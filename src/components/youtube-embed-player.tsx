import * as React from "react"
import {
  ListVideoIcon,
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

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement("script")
      script.src = "https://www.youtube.com/iframe_api"
      script.async = true
      document.head.appendChild(script)
    }
  })

  return ytApiPromise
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
  const hostRef = React.useRef<HTMLDivElement | null>(null)
  const playerRef = React.useRef<YTPlayerInstance | null>(null)
  const onNextRef = React.useRef(onNextItem)
  const shuffleRef = React.useRef(shuffle)

  const [playlistVideos, setPlaylistVideos] = React.useState<string[]>([])
  const [playlistIndex, setPlaylistIndex] = React.useState(0)
  const [nowPlayingTitle, setNowPlayingTitle] = React.useState<string | null>(
    null
  )
  const [videoTitles, setVideoTitles] = React.useState<Record<string, string>>(
    {}
  )
  const [showQueue, setShowQueue] = React.useState(false)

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

  return (
    <div className="flex flex-col gap-1.5 overflow-hidden rounded-lg border border-brand-border bg-card p-1.5 group-data-[collapsible=icon]:hidden">
      <div className="flex items-center justify-between gap-1 px-1">
        <span
          className="inline-flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-foreground"
          title={nowPlayingTitle ?? item.title}
        >
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-status-live"
          />
          <span className="truncate">{nowPlayingTitle ?? item.title}</span>
        </span>
        <div className="flex shrink-0 items-center gap-0.5">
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

      <div
        ref={hostRef}
        className="aspect-video w-full overflow-hidden rounded-md bg-background [&>iframe]:size-full"
      />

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
                  className="h-5 w-7 shrink-0 rounded-sm object-cover bg-muted"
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
