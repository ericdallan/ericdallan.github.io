import * as React from "react"
import {
  ListVideoIcon,
  Loader2Icon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
  RotateCwIcon,
  ShuffleIcon,
  SkipBackIcon,
  SkipForwardIcon,
  TvIcon,
  VideoIcon,
  VideoOffIcon,
  Volume2Icon,
  VolumeXIcon,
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
  playVideo: () => void
  pauseVideo: () => void
  seekTo: (seconds: number, allowSeekAhead: boolean) => void
  getCurrentTime: () => number
  getDuration: () => number
  setVolume: (volume: number) => void
  mute: () => void
  unMute: () => void
  nextVideo: () => void
  previousVideo: () => void
  playVideoAt: (index: number) => void
  setShuffle: (shufflePlaylist: boolean) => void
  setLoop: (loopPlaylists: boolean) => void
  setPlaybackQuality?: (suggestedQuality: string) => void
  getPlaylist: () => string[] | null
  getPlaylistIndex: () => number
  getVideoData: () => YTVideoData
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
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

const TITLE_CACHE_STORAGE_KEY = "ed_yt_title_cache"
const MAX_CACHED_TITLES = 200

function loadTitleCache(): Map<string, string> {
  const map = new Map<string, string>()
  try {
    const raw = window.localStorage.getItem(TITLE_CACHE_STORAGE_KEY)
    if (!raw) return map
    const parsed = JSON.parse(raw) as Record<string, unknown>
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === "string") map.set(k, v)
    }
  } catch {
    // Ignore storage errors
  }
  return map
}

const videoTitleCache =
  typeof window !== "undefined" ? loadTitleCache() : new Map<string, string>()

function saveTitleToCache(videoId: string, title: string): void {
  videoTitleCache.set(videoId, title)
  try {
    const entries = Array.from(videoTitleCache.entries()).slice(
      -MAX_CACHED_TITLES
    )
    window.localStorage.setItem(
      TITLE_CACHE_STORAGE_KEY,
      JSON.stringify(Object.fromEntries(entries))
    )
  } catch {
    // Ignore quota errors
  }
}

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
      saveTitleToCache(videoId, data.title)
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

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
}

export interface YoutubeNowPlayingInfo {
  title: string
  playlistIndex: number
  playlistLength: number
  playlistVideos: string[]
  videoTitles: Record<string, string>
  currentTime: number
  duration: number
  isPlaying: boolean
  isBuffering: boolean
}

export interface YoutubePlayerControls {
  togglePlay: () => void
  next: () => void
  prev: () => void
  skipBy: (deltaSec: number) => void
  seekTo: (targetSec: number) => void
  playVideoAt: (index: number) => void
  loadPlaylistTitles: () => void
}

interface YoutubeEmbedPlayerProps {
  item: YoutubeItem
  volume: number
  isMuted: boolean
  onToggleMute: () => void
  shuffle: boolean
  onToggleShuffle: () => void
  onNextItem: () => void
  onPrevItem: () => void
  onStop: () => void
  onNowPlayingChange?: (info: YoutubeNowPlayingInfo | null) => void
  controlsRef?: React.MutableRefObject<YoutubePlayerControls | null>
  playlistTrigger: React.ReactNode
  playLabel: string
  pauseLabel: string
  rewindLabel: string
  forwardLabel: string
  stopLabel: string
  shuffleLabel: string
  nextLabel: string
  prevLabel: string
}

export function YoutubeEmbedPlayer({
  item,
  volume,
  isMuted,
  onToggleMute,
  shuffle,
  onToggleShuffle,
  onNextItem,
  onPrevItem,
  onStop,
  onNowPlayingChange,
  controlsRef,
  playlistTrigger,
  playLabel,
  pauseLabel,
  rewindLabel,
  forwardLabel,
  stopLabel,
  shuffleLabel,
  nextLabel,
  prevLabel,
}: YoutubeEmbedPlayerProps) {
  const hostRef = React.useRef<HTMLDivElement | null>(null)
  const playerRef = React.useRef<YTPlayerInstance | null>(null)
  const onNextRef = React.useRef(onNextItem)
  const shuffleRef = React.useRef(shuffle)
  const volumeRef = React.useRef(volume)
  const mutedRef = React.useRef(isMuted)
  const showVideoRef = React.useRef(false)

  const [isPlaying, setIsPlaying] = React.useState(false)
  const [isBuffering, setIsBuffering] = React.useState(true)
  const [currentTime, setCurrentTime] = React.useState(0)
  const [duration, setDuration] = React.useState(0)
  const [showVideo, setShowVideo] = React.useState(false)

  const [playlistVideos, setPlaylistVideos] = React.useState<string[]>([])
  const [playlistIndex, setPlaylistIndex] = React.useState(0)
  const [nowPlayingTitle, setNowPlayingTitle] = React.useState<string | null>(
    null
  )
  const [videoTitles, setVideoTitles] = React.useState<Record<string, string>>(
    {}
  )
  const [showQueue, setShowQueue] = React.useState(false)
  const [titlesRequested, setTitlesRequested] = React.useState(false)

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
          saveTitleToCache(data.video_id, data.title)
          const vid = data.video_id
          const title = data.title
          setVideoTitles((prev) =>
            prev[vid] === title ? prev : { ...prev, [vid]: title }
          )
        }
      }
      const dur = player.getDuration()
      if (typeof dur === "number" && Number.isFinite(dur) && dur >= 0) {
        setDuration(dur)
      }
    } catch {
      // Player metadata not ready yet
    }
  }, [])

  React.useEffect(() => {
    onNextRef.current = onNextItem
  }, [onNextItem])

  React.useEffect(() => {
    volumeRef.current = volume
    mutedRef.current = isMuted
    const player = playerRef.current
    if (!player) return
    try {
      player.setVolume(Math.round(volume * 100))
      if (isMuted) {
        player.mute()
      } else {
        player.unMute()
      }
    } catch {
      // Player not ready yet
    }
  }, [volume, isMuted])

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

  React.useEffect(() => {
    showVideoRef.current = showVideo
    if (!showVideo && playerRef.current) {
      try {
        playerRef.current.setPlaybackQuality?.("tiny")
      } catch {
        // Ignore if unsupported
      }
    }
  }, [showVideo])

  // Poll playback progress only while playing (saves CPU/battery when paused)
  React.useEffect(() => {
    if (!isPlaying) return undefined
    const id = window.setInterval(() => {
      const player = playerRef.current
      if (!player) return
      try {
        const curr = player.getCurrentTime()
        const dur = player.getDuration()
        if (typeof curr === "number" && Number.isFinite(curr)) {
          setCurrentTime(curr)
        }
        if (typeof dur === "number" && Number.isFinite(dur) && dur >= 0) {
          setDuration(dur)
        }
      } catch {
        // Ignore before player is ready
      }
    }, 500)
    return () => window.clearInterval(id)
  }, [item.id, isPlaying])

  // Lazily fetch titles for playlist items when queue is opened (cached in localStorage to avoid repeat requests)
  React.useEffect(() => {
    if ((!showQueue && !titlesRequested) || playlistVideos.length === 0) {
      return undefined
    }
    let active = true
    const targets = playlistVideos.slice(0, 15)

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
  }, [showQueue, titlesRequested, playlistVideos])

  React.useEffect(() => {
    let cancelled = false
    const container = hostRef.current
    if (!container) return undefined

    setPlaylistVideos([])
    setPlaylistIndex(0)
    setNowPlayingTitle(null)
    setShowQueue(false)
    setTitlesRequested(false)
    setIsPlaying(false)
    setIsBuffering(true)
    setCurrentTime(0)
    setDuration(0)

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
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          iv_load_policy: 3, // Disable annotations
          cc_load_policy: 0, // Disable auto-captions download
          fs: 0,
          vq: "tiny", // Request lowest 144p video bitrate for audio-first playback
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
              try {
                event.target.setVolume(Math.round(volumeRef.current * 100))
                if (mutedRef.current) {
                  event.target.mute()
                } else {
                  event.target.unMute()
                }
                if (item.playlistId) {
                  event.target.setLoop(true)
                  event.target.setShuffle(shuffleRef.current)
                }
                if (!showVideoRef.current) {
                  event.target.setPlaybackQuality?.("tiny")
                }
                event.target.playVideo()
              } catch {
                // Ignore if player hasn't buffered yet
              }
              syncPlaylistMeta(event.target)
              setIsBuffering(false)
            },
            onStateChange: (event) => {
              syncPlaylistMeta(event.target)
              // 1 = PLAYING, 2 = PAUSED, 3 = BUFFERING, 0 = ENDED
              if (event.data === 1) {
                setIsPlaying(true)
                setIsBuffering(false)
                if (!showVideoRef.current) {
                  try {
                    event.target.setPlaybackQuality?.("tiny")
                  } catch {
                    // Ignore
                  }
                }
              } else if (event.data === 2 || event.data === 5) {
                setIsPlaying(false)
                setIsBuffering(false)
              } else if (event.data === 3) {
                setIsBuffering(true)
              } else if (event.data === 0) {
                setIsPlaying(false)
                if (!item.playlistId) {
                  onNextRef.current()
                }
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
          setIsBuffering(false)
        }
      })
      .catch(() => {
        setIsBuffering(false)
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

  const handleTogglePlay = () => {
    const player = playerRef.current
    if (!player) return
    try {
      if (isPlaying) {
        player.pauseVideo()
      } else {
        player.playVideo()
      }
    } catch {
      // Ignore if player not ready
    }
  }

  const handleSkipBy = (deltaSec: number) => {
    const player = playerRef.current
    if (!player || duration <= 0) return
    try {
      const target = Math.max(0, Math.min(duration, currentTime + deltaSec))
      player.seekTo(target, true)
      setCurrentTime(target)
    } catch {
      // Ignore seek errors
    }
  }

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const player = playerRef.current
    if (!player || duration <= 0) return
    const nextSec = Number.parseFloat(event.target.value)
    if (!Number.isFinite(nextSec)) return
    try {
      player.seekTo(nextSec, true)
      setCurrentTime(nextSec)
    } catch {
      // Ignore seek errors
    }
  }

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

  // Wire browser Media Session API for YouTube (keyboard media keys & OS media widget)
  React.useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) {
      return undefined
    }
    const ms = navigator.mediaSession
    const activeVideoId = playlistVideos[playlistIndex] ?? item.videoId
    if (typeof MediaMetadata !== "undefined") {
      ms.metadata = new MediaMetadata({
        title: nowPlayingTitle ?? item.title,
        artist: item.channel,
        album: "Eric Dallan Portfolio · YouTube",
        artwork: activeVideoId
          ? [
              {
                src: `https://i.ytimg.com/vi/${activeVideoId}/default.jpg`,
                sizes: "120x90",
                type: "image/jpeg",
              },
            ]
          : [],
      })
    }
    ms.playbackState = isPlaying ? "playing" : "paused"

    const safeSet = (
      action: MediaSessionAction,
      handler: MediaSessionActionHandler | null
    ) => {
      try {
        ms.setActionHandler(action, handler)
      } catch {
        // Unsupported action
      }
    }

    safeSet("play", () => {
      try {
        playerRef.current?.playVideo()
      } catch {
        // Ignore
      }
    })
    safeSet("pause", () => {
      try {
        playerRef.current?.pauseVideo()
      } catch {
        // Ignore
      }
    })
    safeSet("previoustrack", () => {
      if (item.playlistId && playerRef.current) {
        try {
          playerRef.current.previousVideo()
          return
        } catch {
          // Fallback
        }
      }
      onPrevItem()
    })
    safeSet("nexttrack", () => {
      if (item.playlistId && playerRef.current) {
        try {
          playerRef.current.nextVideo()
          return
        } catch {
          // Fallback
        }
      }
      onNextItem()
    })
    safeSet("seekbackward", () => {
      const player = playerRef.current
      if (!player || duration <= 0) return
      try {
        const nextSec = Math.max(0, player.getCurrentTime() - 10)
        player.seekTo(nextSec, true)
        setCurrentTime(nextSec)
      } catch {
        // Ignore
      }
    })
    safeSet("seekforward", () => {
      const player = playerRef.current
      if (!player || duration <= 0) return
      try {
        const nextSec = Math.min(duration, player.getCurrentTime() + 10)
        player.seekTo(nextSec, true)
        setCurrentTime(nextSec)
      } catch {
        // Ignore
      }
    })

    return () => {
      safeSet("play", null)
      safeSet("pause", null)
      safeSet("previoustrack", null)
      safeSet("nexttrack", null)
      safeSet("seekbackward", null)
      safeSet("seekforward", null)
    }
  }, [
    item.title,
    item.channel,
    item.videoId,
    item.playlistId,
    nowPlayingTitle,
    isPlaying,
    duration,
    playlistVideos,
    playlistIndex,
    onNextItem,
    onPrevItem,
  ])

  // Report real-time now-playing metadata & controls up to sidebar/popover (works even when sidebar is collapsed)
  React.useEffect(() => {
    onNowPlayingChange?.({
      title: nowPlayingTitle ?? item.title,
      playlistIndex,
      playlistLength: playlistVideos.length,
      playlistVideos,
      videoTitles,
      currentTime,
      duration,
      isPlaying,
      isBuffering,
    })
  }, [
    onNowPlayingChange,
    nowPlayingTitle,
    item.title,
    playlistIndex,
    playlistVideos,
    videoTitles,
    currentTime,
    duration,
    isPlaying,
    isBuffering,
  ])

  React.useEffect(() => {
    return () => {
      onNowPlayingChange?.(null)
    }
  }, [onNowPlayingChange])

  React.useEffect(() => {
    if (!controlsRef) return undefined
    controlsRef.current = {
      togglePlay: () => {
        const player = playerRef.current
        if (!player) return
        try {
          if (isPlaying) {
            player.pauseVideo()
          } else {
            player.playVideo()
          }
        } catch {
          // Ignore
        }
      },
      next: () => {
        if (item.playlistId && playerRef.current) {
          try {
            playerRef.current.nextVideo()
            return
          } catch {
            // Fallback
          }
        }
        onNextItem()
      },
      prev: () => {
        if (item.playlistId && playerRef.current) {
          try {
            playerRef.current.previousVideo()
            return
          } catch {
            // Fallback
          }
        }
        onPrevItem()
      },
      skipBy: (deltaSec: number) => {
        const player = playerRef.current
        if (!player || duration <= 0) return
        try {
          const target = Math.max(0, Math.min(duration, player.getCurrentTime() + deltaSec))
          player.seekTo(target, true)
          setCurrentTime(target)
        } catch {
          // Ignore
        }
      },
      seekTo: (targetSec: number) => {
        const player = playerRef.current
        if (!player || duration <= 0) return
        try {
          const clamped = Math.max(0, Math.min(duration, targetSec))
          player.seekTo(clamped, true)
          setCurrentTime(clamped)
        } catch {
          // Ignore
        }
      },
      playVideoAt: (index: number) => {
        const player = playerRef.current
        if (!player) return
        try {
          player.playVideoAt(index)
          setPlaylistIndex(index)
        } catch {
          // Ignore
        }
      },
      loadPlaylistTitles: () => {
        setTitlesRequested(true)
      },
    }
    return () => {
      controlsRef.current = null
    }
  }, [controlsRef, isPlaying, duration, item.playlistId, onNextItem, onPrevItem])

  const isLive = duration <= 0
  const progressPct = isLive
    ? 100
    : Math.min(100, Math.max(0, (currentTime / duration) * 100))

  return (
    <div className="relative">
      {/* Single persistent YouTube host node — never unmounted or `display: none` when toggling video or collapsing sidebar */}
      <div
        className={cn(
          showVideo
            ? "mb-2 aspect-video w-full overflow-hidden rounded-md border border-brand-border bg-background group-data-[collapsible=icon]:pointer-events-none group-data-[collapsible=icon]:fixed group-data-[collapsible=icon]:top-0 group-data-[collapsible=icon]:left-0 group-data-[collapsible=icon]:m-0 group-data-[collapsible=icon]:size-px group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:opacity-0"
            : "pointer-events-none fixed top-0 left-0 size-px overflow-hidden opacity-0"
        )}
      >
        <div ref={hostRef} className="size-full [&>iframe]:size-full" />
      </div>

      <div className="flex flex-col gap-2 rounded-lg border border-brand-border bg-brand-soft/45 p-2.5 transition-colors group-data-[collapsible=icon]:hidden">

      {/* Full-width Title Row (up to 2 lines so song titles are clearly readable) */}
      <div
        className="flex items-start gap-1.5"
        title={nowPlayingTitle ?? item.title}
      >
        <TvIcon className="mt-0.5 size-3.5 shrink-0 text-brand" />
        <span className="line-clamp-2 min-w-0 flex-1 text-xs leading-snug font-medium text-foreground">
          {nowPlayingTitle ?? item.title}
        </span>
      </div>

      {/* Meta + Utility Actions Row */}
      <div className="flex items-center justify-between gap-1">
        <span className="truncate font-mono text-[10px] text-muted-foreground tabular-nums">
          {playlistVideos.length > 0
            ? `Playlist · ${playlistIndex + 1}/${playlistVideos.length}`
            : item.channel}
        </span>

        <div className="flex shrink-0 items-center gap-0.5">
          {playlistVideos.length > 0 && (
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => setShowQueue((prev) => !prev)}
              aria-label={`Playlist videos (${playlistVideos.length})`}
              title={`Playlist videos (${playlistVideos.length})`}
              className={cn(
                "text-muted-foreground hover:text-foreground",
                showQueue && "text-brand"
              )}
            >
              <ListVideoIcon />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => setShowVideo((prev) => !prev)}
            aria-label={showVideo ? "Hide video (audio only)" : "Show video"}
            title={showVideo ? "Hide video (audio only)" : "Show video"}
            className={cn(
              "text-muted-foreground hover:text-foreground",
              showVideo && "text-brand"
            )}
          >
            {showVideo ? <VideoIcon /> : <VideoOffIcon />}
          </Button>
          {playlistTrigger}
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={onStop}
            aria-label={stopLabel}
            title={stopLabel}
            className="text-muted-foreground hover:text-foreground"
          >
            <XIcon />
          </Button>
        </div>
      </div>

      {/* Interactive Progress Bar (same look & feel as Lo-Fi MP3 player) */}
      <div className="flex items-center gap-2">
        <div className="relative flex h-3 flex-1 items-center">
          <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-brand transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          {!isLive && (
            <input
              type="range"
              min={0}
              max={duration}
              step={1}
              value={Math.min(currentTime, duration)}
              onChange={handleSeek}
              aria-label="Seek YouTube audio"
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          )}
        </div>
        <span className="shrink-0 font-mono text-[10px] text-muted-foreground tabular-nums">
          {isLive
            ? "LIVE"
            : `${formatTime(currentTime)} / ${formatTime(duration)}`}
        </span>
      </div>

      {/* Unified Playback Controls */}
      <div className="flex items-center justify-between gap-0.5">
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
          onClick={() => handleSkipBy(-10)}
          disabled={isLive}
          aria-label={rewindLabel}
          title={rewindLabel}
        >
          <RotateCcwIcon />
        </Button>
        <Button
          variant={isPlaying ? "default" : "outline"}
          size="icon-xs"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? pauseLabel : playLabel}
          title={isPlaying ? pauseLabel : playLabel}
        >
          {isBuffering ? (
            <Loader2Icon className="animate-spin" />
          ) : isPlaying ? (
            <PauseIcon />
          ) : (
            <PlayIcon />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={() => handleSkipBy(10)}
          disabled={isLive}
          aria-label={forwardLabel}
          title={forwardLabel}
        >
          <RotateCwIcon />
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
          onClick={onToggleMute}
          aria-label={isMuted ? "Unmute" : "Mute"}
          title={isMuted ? "Unmute" : "Mute"}
          className={cn(isMuted && "text-muted-foreground")}
        >
          {isMuted || volume === 0 ? <VolumeXIcon /> : <Volume2Icon />}
        </Button>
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
    </div>
  )
}
