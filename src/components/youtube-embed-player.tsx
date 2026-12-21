import * as React from "react"
import {
  ChevronDownIcon,
  ChevronUpIcon,
  GripHorizontalIcon,
  ListVideoIcon,
  Maximize2Icon,
  Minimize2Icon,
  MoveIcon,
  RotateCcwIcon,
  ShuffleIcon,
  SkipBackIcon,
  SkipForwardIcon,
  XIcon,
} from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import type { YoutubeItem } from "@/data/youtube-presets"

interface YTVideoData {
  video_id?: string
  title?: string
  author?: string
}

interface YTPlayerInstance {
  destroy: () => void
  nextVideo: () => void
  previousVideo: () => void
  playVideoAt: (index: number) => void
  setShuffle: (shufflePlaylist: boolean) => void
  setLoop: (loopPlaylists: boolean) => void
  getPlaylist: () => string[] | null
  getPlaylistIndex: () => number
  getVideoData: () => YTVideoData
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      host?: string
      videoId?: string
      playerVars?: Record<string, string | number>
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void
        onStateChange?: (event: {
          data: number
          target: YTPlayerInstance
        }) => void
      }
    }
  ) => YTPlayerInstance
}

declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

interface PlayerLayoutState {
  isFloating: boolean
  isMinimized: boolean
  isMaximized: boolean
  x: number
  y: number
  width: number
}

const LAYOUT_STORAGE_KEY = "ed_yt_player_layout"
const MIN_WIDTH = 260
const MAX_WIDTH = 920
const DEFAULT_FLOATING_WIDTH = 360
const VIEWPORT_MARGIN = 12
const TOP_SAFE_MARGIN = 64 // Clears the h-14 (56px) sticky top navbar + 8px gap

const videoTitleCache = new Map<string, string>()

async function fetchVideoTitle(videoId: string): Promise<string | null> {
  const cached = videoTitleCache.get(videoId)
  if (cached) return cached

  try {
    const res = await fetch(
      `https://noembed.com/embed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}`
    )
    if (!res.ok) return null
    const data = (await res.json()) as { title?: string }
    if (data.title && typeof data.title === "string") {
      videoTitleCache.set(videoId, data.title)
      return data.title
    }
  } catch {
    // Ignore offline or CORS errors
  }
  return null
}

let ytApiPromise: Promise<YTNamespace> | null = null

function loadYoutubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Browser required"))
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT)
  }
  if (ytApiPromise) {
    return ytApiPromise
  }

  ytApiPromise = new Promise<YTNamespace>((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.()
      if (window.YT) {
        resolve(window.YT)
      }
    }

    if (
      !document.querySelector('script[src="https://www.youtube.com/iframe_api"]')
    ) {
      const script = document.createElement("script")
      script.src = "https://www.youtube.com/iframe_api"
      script.async = true
      document.head.appendChild(script)
    }
  })

  return ytApiPromise
}

function clampWidth(width: number): number {
  const maxAllowed =
    typeof window !== "undefined"
      ? Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, window.innerWidth - VIEWPORT_MARGIN * 2))
      : MAX_WIDTH
  return Math.round(Math.min(maxAllowed, Math.max(MIN_WIDTH, width)))
}

function clampCoords(x: number, y: number, width: number): { x: number; y: number } {
  if (typeof window === "undefined") return { x, y }
  const maxX = Math.max(VIEWPORT_MARGIN, window.innerWidth - width - VIEWPORT_MARGIN)
  const maxY = Math.max(TOP_SAFE_MARGIN, window.innerHeight - 120)
  return {
    x: Math.round(Math.min(maxX, Math.max(VIEWPORT_MARGIN, x))),
    y: Math.round(Math.min(maxY, Math.max(TOP_SAFE_MARGIN, y))),
  }
}

function getDefaultDockedLayout(): PlayerLayoutState {
  return {
    isFloating: false,
    isMinimized: false,
    isMaximized: false,
    x: VIEWPORT_MARGIN,
    y: VIEWPORT_MARGIN,
    width: DEFAULT_FLOATING_WIDTH,
  }
}

function readStoredLayout(): PlayerLayoutState {
  try {
    const raw = window.localStorage.getItem(LAYOUT_STORAGE_KEY)
    if (!raw) return getDefaultDockedLayout()
    const parsed = JSON.parse(raw) as Partial<PlayerLayoutState>
    const width = clampWidth(
      typeof parsed.width === "number" ? parsed.width : DEFAULT_FLOATING_WIDTH
    )
    const coords = clampCoords(
      typeof parsed.x === "number" ? parsed.x : VIEWPORT_MARGIN,
      typeof parsed.y === "number" ? parsed.y : VIEWPORT_MARGIN,
      width
    )
    return {
      isFloating: Boolean(parsed.isFloating),
      isMinimized: Boolean(parsed.isMinimized),
      isMaximized: false,
      x: coords.x,
      y: coords.y,
      width,
    }
  } catch {
    return getDefaultDockedLayout()
  }
}

function persistLayout(layout: PlayerLayoutState): void {
  try {
    if (!layout.isFloating && !layout.isMinimized) {
      window.localStorage.removeItem(LAYOUT_STORAGE_KEY)
      return
    }
    window.localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(layout))
  } catch {
    // Ignore storage errors
  }
}

interface YoutubeEmbedPlayerProps {
  item: YoutubeItem
  shuffle: boolean
  onToggleShuffle: () => void
  onNextItem: () => void
  onPrevItem: () => void
  onStop: () => void
  stopLabel: string
  shuffleLabel: string
  nextLabel: string
  prevLabel: string
}

export function YoutubeEmbedPlayer({
  item,
  shuffle,
  onToggleShuffle,
  onNextItem,
  onPrevItem,
  onStop,
  stopLabel,
  shuffleLabel,
  nextLabel,
  prevLabel,
}: YoutubeEmbedPlayerProps) {
  const cardRef = React.useRef<HTMLDivElement | null>(null)
  const hostRef = React.useRef<HTMLDivElement | null>(null)
  const playerRef = React.useRef<YTPlayerInstance | null>(null)
  const onNextRef = React.useRef(onNextItem)
  const shuffleRef = React.useRef(shuffle)
  const preMaxLayoutRef = React.useRef<PlayerLayoutState | null>(null)
  const pinchStateRef = React.useRef<{
    startDist: number
    startWidth: number
  } | null>(null)

  const [layout, setLayout] = React.useState<PlayerLayoutState>(readStoredLayout)
  const [isInteracting, setIsInteracting] = React.useState(false)

  const [playlistVideos, setPlaylistVideos] = React.useState<string[]>([])
  const [playlistIndex, setPlaylistIndex] = React.useState(0)
  const [nowPlayingTitle, setNowPlayingTitle] = React.useState<string | null>(
    null
  )
  const [videoTitles, setVideoTitles] = React.useState<Record<string, string>>(
    {}
  )
  const [showQueue, setShowQueue] = React.useState(false)

  const updateLayout = React.useCallback(
    (updater: (prev: PlayerLayoutState) => PlayerLayoutState) => {
      setLayout((prev) => {
        const next = updater(prev)
        persistLayout(next)
        return next
      })
    },
    []
  )

  // Keep floating player inside viewport when browser window resizes
  React.useEffect(() => {
    if (!layout.isFloating) return undefined
    const handleWindowResize = () => {
      updateLayout((prev) => {
        if (!prev.isFloating) return prev
        const width = clampWidth(prev.width)
        const coords = clampCoords(prev.x, prev.y, width)
        return { ...prev, width, x: coords.x, y: coords.y }
      })
    }
    window.addEventListener("resize", handleWindowResize)
    return () => window.removeEventListener("resize", handleWindowResize)
  }, [layout.isFloating, updateLayout])

  const syncPlaylistMeta = React.useCallback((player: YTPlayerInstance) => {
    try {
      const list = player.getPlaylist()
      if (Array.isArray(list) && list.length > 0) {
        setPlaylistVideos(list)
      }
      const idx = player.getPlaylistIndex()
      if (typeof idx === "number" && idx >= 0) {
        setPlaylistIndex(idx)
      }
      const data = player.getVideoData()
      if (data?.title) {
        setNowPlayingTitle(data.title)
        if (data.video_id) {
          videoTitleCache.set(data.video_id, data.title)
          const vid = data.video_id
          const title = data.title
          setVideoTitles((prev) =>
            prev[vid] === title ? prev : { ...prev, [vid]: title }
          )
        }
      }
    } catch {
      // Player metadata not ready yet
    }
  }, [])

  React.useEffect(() => {
    onNextRef.current = onNextItem
  }, [onNextItem])

  React.useEffect(() => {
    shuffleRef.current = shuffle
    if (item.playlistId && playerRef.current) {
      try {
        playerRef.current.setShuffle(shuffle)
        syncPlaylistMeta(playerRef.current)
      } catch {
        // Player not ready yet
      }
    }
  }, [shuffle, item.playlistId, syncPlaylistMeta])

  // Lazily fetch titles for playlist items only when the queue drawer is open
  React.useEffect(() => {
    if (!showQueue || playlistVideos.length === 0) return undefined
    let active = true
    const targets = playlistVideos.slice(0, 30)

    void (async () => {
      for (const vid of targets) {
        if (!active) return
        if (videoTitleCache.has(vid)) {
          const cached = videoTitleCache.get(vid)!
          setVideoTitles((prev) =>
            prev[vid] === cached ? prev : { ...prev, [vid]: cached }
          )
          continue
        }
        const title = await fetchVideoTitle(vid)
        if (!active || !title) continue
        setVideoTitles((prev) =>
          prev[vid] === title ? prev : { ...prev, [vid]: title }
        )
      }
    })()

    return () => {
      active = false
    }
  }, [showQueue, playlistVideos])

  React.useEffect(() => {
    let cancelled = false
    const container = hostRef.current
    if (!container) return undefined

    setPlaylistVideos([])
    setPlaylistIndex(0)
    setNowPlayingTitle(null)
    setShowQueue(false)

    container.innerHTML = ""
    const mountEl = document.createElement("div")
    mountEl.className = "size-full"
    container.appendChild(mountEl)

    void loadYoutubeIframeApi()
      .then((YT) => {
        if (cancelled) return
        if (!item.videoId && !item.playlistId) return

        const playerVars: Record<string, string | number> = {
          autoplay: 1,
          rel: 1,
          modestbranding: 1,
          origin: window.location.origin,
        }
        if (item.playlistId) {
          playerVars.listType = "playlist"
          playerVars.list = item.playlistId
        }

        const playerOptions: {
          videoId?: string
          playerVars: Record<string, string | number>
          events: {
            onReady: (event: { target: YTPlayerInstance }) => void
            onStateChange: (event: {
              data: number
              target: YTPlayerInstance
            }) => void
          }
        } = {
          playerVars,
          events: {
            onReady: (event) => {
              if (item.playlistId) {
                try {
                  event.target.setLoop(true)
                  event.target.setShuffle(shuffleRef.current)
                } catch {
                  // Ignore if playlist hasn't buffered yet
                }
              }
              syncPlaylistMeta(event.target)
            },
            onStateChange: (event) => {
              syncPlaylistMeta(event.target)
              // 0 === YT.PlayerState.ENDED
              if (event.data === 0 && !item.playlistId) {
                onNextRef.current()
              }
            },
          },
        }

        // Only pass videoId when present; passing `videoId: undefined` causes
        // YouTube's www-widgetapi.js to throw "Error: Invalid video id".
        if (item.videoId) {
          playerOptions.videoId = item.videoId
        }

        try {
          const player = new YT.Player(mountEl, playerOptions)
          playerRef.current = player
        } catch {
          // Ignore invalid embed initialization
        }
      })
      .catch(() => {
        // Ignore script load errors when offline
      })

    return () => {
      cancelled = true
      if (playerRef.current) {
        try {
          playerRef.current.destroy()
        } catch {
          // Ignore destroy errors
        }
        playerRef.current = null
      }
    }
  }, [item.id, item.videoId, item.playlistId, syncPlaylistMeta])

  const handleNext = () => {
    if (item.playlistId && playerRef.current) {
      try {
        playerRef.current.nextVideo()
        return
      } catch {
        // Fallback to queue next
      }
    }
    onNextItem()
  }

  const handlePrev = () => {
    if (item.playlistId && playerRef.current) {
      try {
        playerRef.current.previousVideo()
        return
      } catch {
        // Fallback to queue prev
      }
    }
    onPrevItem()
  }

  const handleSelectPlaylistIndex = (index: number) => {
    if (!playerRef.current) return
    try {
      playerRef.current.playVideoAt(index)
      setPlaylistIndex(index)
    } catch {
      // Ignore if player not ready
    }
  }

  // Float player out of sidebar to bottom-right corner
  const handleFloatOut = () => {
    const width = clampWidth(DEFAULT_FLOATING_WIDTH)
    const estHeight = Math.round((width * 9) / 16) + 76
    const coords = clampCoords(
      window.innerWidth - width - 20,
      window.innerHeight - estHeight - 20,
      width
    )
    updateLayout((prev) => ({
      ...prev,
      isFloating: true,
      isMaximized: false,
      width,
      x: coords.x,
      y: coords.y,
    }))
  }

  // Collapse / expand video box while keeping audio playing
  const handleToggleMinimize = () => {
    updateLayout((prev) => ({
      ...prev,
      isMinimized: !prev.isMinimized,
      isMaximized: false,
    }))
  }

  // Maximize to theater floating size or restore previous layout
  const handleToggleMaximize = () => {
    if (layout.isMaximized && preMaxLayoutRef.current) {
      const restored = preMaxLayoutRef.current
      preMaxLayoutRef.current = null
      updateLayout(() => restored)
      return
    }
    preMaxLayoutRef.current = layout
    const width = clampWidth(Math.min(720, window.innerWidth - 32))
    const estHeight = Math.round((width * 9) / 16) + 80
    const coords = clampCoords(
      (window.innerWidth - width) / 2,
      Math.max(TOP_SAFE_MARGIN, (window.innerHeight - estHeight) / 2),
      width
    )
    updateLayout(() => ({
      isFloating: true,
      isMinimized: false,
      isMaximized: true,
      width,
      x: coords.x,
      y: coords.y,
    }))
  }

  // Reset position & size back into sidebar
  const handleReset = () => {
    preMaxLayoutRef.current = null
    updateLayout(() => getDefaultDockedLayout())
  }

  // Drag header to move player anywhere on screen (auto-floats if docked)
  const handleDragPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return
    if (e.button !== 0 && e.pointerType === "mouse") return

    const rect = cardRef.current?.getBoundingClientRect()
    const startX = e.clientX
    const startY = e.clientY
    const originX = layout.isFloating ? layout.x : (rect?.left ?? VIEWPORT_MARGIN)
    const originY = layout.isFloating ? layout.y : (rect?.top ?? VIEWPORT_MARGIN)
    const activeWidth = layout.isFloating
      ? layout.width
      : clampWidth(Math.max(DEFAULT_FLOATING_WIDTH, rect?.width ?? DEFAULT_FLOATING_WIDTH))

    let moved = false
    setIsInteracting(true)

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX
      const dy = ev.clientY - startY
      if (!moved && Math.hypot(dx, dy) < 4) return
      moved = true
      const coords = clampCoords(originX + dx, originY + dy, activeWidth)
      updateLayout((prev) => ({
        ...prev,
        isFloating: true,
        isMaximized: false,
        width: activeWidth,
        x: coords.x,
        y: coords.y,
      }))
    }

    const onUp = () => {
      setIsInteracting(false)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onUp)
    }

    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onUp)
  }

  // Drag bottom-right corner handle to resize width (auto-floats if docked)
  const handleResizePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    e.preventDefault()

    const rect = cardRef.current?.getBoundingClientRect()
    const startX = e.clientX
    const originX = layout.isFloating ? layout.x : (rect?.left ?? VIEWPORT_MARGIN)
    const originY = layout.isFloating ? layout.y : (rect?.top ?? VIEWPORT_MARGIN)
    const startWidth = layout.isFloating
      ? layout.width
      : clampWidth(rect?.width ?? DEFAULT_FLOATING_WIDTH)

    setIsInteracting(true)

    const onMove = (ev: PointerEvent) => {
      const nextWidth = clampWidth(startWidth + (ev.clientX - startX))
      const coords = clampCoords(originX, originY, nextWidth)
      updateLayout((prev) => ({
        ...prev,
        isFloating: true,
        isMinimized: false,
        isMaximized: false,
        width: nextWidth,
        x: coords.x,
        y: coords.y,
      }))
    }

    const onUp = () => {
      setIsInteracting(false)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onUp)
    }

    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onUp)
  }

  // Two-finger pinch gesture to resize on touch devices
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 2) return
    const dx = e.touches[0].clientX - e.touches[1].clientX
    const dy = e.touches[0].clientY - e.touches[1].clientY
    const dist = Math.hypot(dx, dy)
    if (dist < 10) return
    const rect = cardRef.current?.getBoundingClientRect()
    pinchStateRef.current = {
      startDist: dist,
      startWidth: layout.isFloating
        ? layout.width
        : clampWidth(rect?.width ?? DEFAULT_FLOATING_WIDTH),
    }
    setIsInteracting(true)
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 2 || !pinchStateRef.current) return
    const dx = e.touches[0].clientX - e.touches[1].clientX
    const dy = e.touches[0].clientY - e.touches[1].clientY
    const dist = Math.hypot(dx, dy)
    const scale = dist / pinchStateRef.current.startDist
    const nextWidth = clampWidth(pinchStateRef.current.startWidth * scale)
    const rect = cardRef.current?.getBoundingClientRect()

    updateLayout((prev) => {
      const originX = prev.isFloating ? prev.x : (rect?.left ?? VIEWPORT_MARGIN)
      const originY = prev.isFloating ? prev.y : (rect?.top ?? VIEWPORT_MARGIN)
      const coords = clampCoords(originX, originY, nextWidth)
      return {
        ...prev,
        isFloating: true,
        isMinimized: false,
        isMaximized: false,
        width: nextWidth,
        x: coords.x,
        y: coords.y,
      }
    })
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2 && pinchStateRef.current) {
      pinchStateRef.current = null
      setIsInteracting(false)
    }
  }

  const isModified = layout.isFloating || layout.isMinimized || layout.isMaximized

  return (
    <div
      ref={cardRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={
        layout.isFloating
          ? {
              left: `${layout.x}px`,
              top: `${layout.y}px`,
              width: `${layout.width}px`,
            }
          : undefined
      }
      className={cn(
        "flex flex-col gap-1.5 overflow-hidden rounded-lg border border-brand-border bg-card p-1.5 select-none",
        layout.isFloating
          ? "fixed z-50 shadow-2xl ring-1 ring-border/70"
          : "relative group-data-[collapsible=icon]:hidden"
      )}
    >
      {/* Top Drag Header & Window Controls */}
      <div
        onPointerDown={handleDragPointerDown}
        onDoubleClick={handleToggleMaximize}
        title="Drag to move · Double-click to maximize"
        className="flex cursor-grab items-center justify-between gap-1 rounded px-1 py-0.5 active:cursor-grabbing"
      >
        <span
          className="inline-flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-foreground"
          title={nowPlayingTitle ?? item.title}
        >
          <GripHorizontalIcon className="size-3 shrink-0 text-muted-foreground" />
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-status-live"
          />
          <span className="truncate">{nowPlayingTitle ?? item.title}</span>
        </span>

        <div className="flex shrink-0 items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={handleToggleMinimize}
            aria-label={layout.isMinimized ? "Expand video" : "Collapse video"}
            title={layout.isMinimized ? "Expand video" : "Collapse video"}
          >
            {layout.isMinimized ? <ChevronUpIcon /> : <ChevronDownIcon />}
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={handleToggleMaximize}
            aria-label={layout.isMaximized ? "Restore size" : "Maximize"}
            title={layout.isMaximized ? "Restore size" : "Maximize"}
          >
            {layout.isMaximized ? <Minimize2Icon /> : <Maximize2Icon />}
          </Button>
          {isModified ? (
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={handleReset}
              aria-label="Reset to sidebar"
              title="Reset position & size to sidebar"
            >
              <RotateCcwIcon />
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={handleFloatOut}
              aria-label="Pop out player"
              title="Move out of sidebar"
            >
              <MoveIcon />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={onStop}
            aria-label={stopLabel}
            title={stopLabel}
          >
            <XIcon />
          </Button>
        </div>
      </div>

      {/* Video Frame (kept mounted via h-0 when minimized so audio keeps playing) */}
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-md bg-background transition-[height] duration-150",
          layout.isMinimized ? "h-0" : "aspect-video"
        )}
      >
        <div ref={hostRef} className="size-full [&>iframe]:size-full" />
        {/* Transparent drag/resize shield prevents YouTube iframe from stealing pointer events */}
        {isInteracting && <div className="absolute inset-0 z-10" />}
      </div>

      {/* Playback Controls + Resize Handle */}
      <div className="flex items-center justify-between gap-1 px-0.5">
        <div className="flex items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={handlePrev}
            aria-label={prevLabel}
            title={prevLabel}
          >
            <SkipBackIcon />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={onToggleShuffle}
            aria-label={shuffleLabel}
            title={shuffleLabel}
            className={cn(shuffle && "text-brand")}
          >
            <ShuffleIcon />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={handleNext}
            aria-label={nextLabel}
            title={nextLabel}
          >
            <SkipForwardIcon />
          </Button>
          {playlistVideos.length > 0 && (
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => setShowQueue((prev) => !prev)}
              aria-label={`Playlist videos (${playlistVideos.length})`}
              title={`Playlist videos (${playlistVideos.length})`}
              className={cn(showQueue && "text-brand")}
            >
              <ListVideoIcon />
            </Button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {layout.isFloating && !layout.isMinimized && (
            <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
              {layout.width}px
            </span>
          )}
          <button
            type="button"
            onPointerDown={handleResizePointerDown}
            aria-label="Drag to resize player"
            title="Drag corner or pinch to resize"
            className="flex size-5 cursor-nwse-resize items-center justify-center rounded text-muted-foreground/70 transition-colors hover:bg-muted hover:text-foreground"
          >
            <svg
              viewBox="0 0 12 12"
              className="size-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 10L10 4M7.5 10L10 7.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Expandable Playlist Queue */}
      {showQueue && playlistVideos.length > 0 && (
        <div className="flex max-h-44 flex-col gap-0.5 overflow-y-auto border-t border-border/60 pt-1.5">
          <div className="flex items-center justify-between px-1 pb-0.5 text-[10px] font-medium text-muted-foreground">
            <span>Playlist ({playlistVideos.length})</span>
            <span className="font-mono tabular-nums">
              {playlistIndex + 1}/{playlistVideos.length}
            </span>
          </div>
          {playlistVideos.map((vid, idx) => {
            const isCurrent = idx === playlistIndex
            const label = videoTitles[vid] ?? `Video #${idx + 1} · ${vid}`
            return (
              <button
                key={`${vid}-${idx}`}
                type="button"
                onClick={() => handleSelectPlaylistIndex(idx)}
                className={cn(
                  "flex items-center gap-2 rounded-md px-1.5 py-1 text-left transition-colors hover:bg-muted/70",
                  isCurrent && "bg-brand-soft text-foreground"
                )}
              >
                <span className="w-4 shrink-0 font-mono text-[10px] text-muted-foreground tabular-nums">
                  {isCurrent ? (
                    <span className="inline-block size-1.5 rounded-full bg-brand" />
                  ) : (
                    String(idx + 1).padStart(2, "0")
                  )}
                </span>
                <img
                  src={`https://i.ytimg.com/vi/${vid}/default.jpg`}
                  alt=""
                  loading="lazy"
                  className="h-5 w-7 shrink-0 rounded-sm bg-muted object-cover"
                />
                <span className="min-w-0 flex-1 truncate text-[11px] font-medium">
                  {label}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
