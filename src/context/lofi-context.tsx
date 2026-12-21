import * as React from "react"

import type {
  YoutubeNowPlayingInfo,
  YoutubePlayerControls,
} from "@/components/youtube-embed-player"
import { LOFI_PLAYLIST, type LofiTrack } from "@/data/lofi-playlist"
import { YOUTUBE_PRESETS, type YoutubeItem } from "@/data/youtube-presets"
import { LofiAudioEngine } from "@/lib/lofi-audio-engine"
import type { ParsedYoutubeTarget } from "@/lib/youtube"

const VOLUME_STORAGE_KEY = "ed_lofi_volume"
const YT_STORAGE_KEY = "ed_yt_saved_items"

interface LofiContextValue {
  tracks: LofiTrack[]
  currentIndex: number
  currentTrack: LofiTrack
  isPlaying: boolean
  isLoading: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  togglePlay: () => void
  nextTrack: () => void
  prevTrack: () => void
  selectTrack: (index: number, autoPlay?: boolean) => void
  skipBy: (deltaSec: number) => void
  seekTo: (targetSec: number) => void
  setVolume: (nextVolume: number) => void
  toggleMute: () => void
  youtubePresets: YoutubeItem[]
  savedYoutube: YoutubeItem[]
  activeYoutube: YoutubeItem | null
  youtubeNowPlaying: YoutubeNowPlayingInfo | null
  setYoutubeNowPlaying: (info: YoutubeNowPlayingInfo | null) => void
  youtubeControlsRef: React.MutableRefObject<YoutubePlayerControls | null>
  youtubeShuffle: boolean
  toggleYoutubeShuffle: () => void
  playYoutube: (item: YoutubeItem) => void
  nextYoutube: () => void
  prevYoutube: () => void
  stopYoutube: () => void
  saveYoutubeItem: (
    target: ParsedYoutubeTarget,
    customTitle?: string
  ) => YoutubeItem
  removeYoutubeItem: (id: string) => void
}

const LofiContext = React.createContext<LofiContextValue | undefined>(undefined)

function readStoredVolume(): number {
  try {
    const raw = window.localStorage.getItem(VOLUME_STORAGE_KEY)
    const parsed = raw ? Number.parseFloat(raw) : 0.45
    return Number.isFinite(parsed) && parsed >= 0 && parsed <= 1 ? parsed : 0.45
  } catch {
    return 0.45
  }
}

function readSavedYoutube(): YoutubeItem[] {
  try {
    const raw = window.localStorage.getItem(YT_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is YoutubeItem =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as YoutubeItem).id === "string" &&
        typeof (item as YoutubeItem).title === "string" &&
        (typeof (item as YoutubeItem).videoId === "string" ||
          typeof (item as YoutubeItem).playlistId === "string")
    )
  } catch {
    return []
  }
}

export function LofiProvider({ children }: { children: React.ReactNode }) {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [isPlaying, setIsPlaying] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)
  const [currentTime, setCurrentTime] = React.useState(0)
  const [duration, setDuration] = React.useState(LOFI_PLAYLIST[0].durationSec)
  const [volume, setVolumeState] = React.useState<number>(readStoredVolume)
  const [isMuted, setIsMuted] = React.useState(false)

  const [savedYoutube, setSavedYoutube] =
    React.useState<YoutubeItem[]>(readSavedYoutube)
  const [activeYoutube, setActiveYoutube] = React.useState<YoutubeItem | null>(
    null
  )
  const [youtubeNowPlaying, setYoutubeNowPlaying] =
    React.useState<YoutubeNowPlayingInfo | null>(null)
  const youtubeControlsRef = React.useRef<YoutubePlayerControls | null>(null)
  const [youtubeShuffle, setYoutubeShuffle] = React.useState(true)

  const engineRef = React.useRef<LofiAudioEngine | null>(null)
  const indexRef = React.useRef(0)
  const playingRef = React.useRef(false)

  React.useEffect(() => {
    const engine = new LofiAudioEngine(LOFI_PLAYLIST[0], {
      onTimeUpdate: (timeSec, durSec) => {
        setCurrentTime(timeSec)
        setDuration(durSec)
      },
      onLoadingChange: (loading) => {
        setIsLoading(loading)
      },
      onTrackEnded: () => {
        const nextIdx = (indexRef.current + 1) % LOFI_PLAYLIST.length
        indexRef.current = nextIdx
        setCurrentIndex(nextIdx)
        playingRef.current = true
        setIsPlaying(true)
        engine.loadTrack(LOFI_PLAYLIST[nextIdx], true)
      },
    })
    engine.setVolume(readStoredVolume())
    engineRef.current = engine

    return () => {
      engine.dispose()
      engineRef.current = null
    }
  }, [])

  const pauseLofiInternal = React.useCallback(() => {
    const engine = engineRef.current
    if (engine && playingRef.current) {
      engine.pause()
      playingRef.current = false
      setIsPlaying(false)
    }
  }, [])

  const togglePlay = React.useCallback(() => {
    const engine = engineRef.current
    if (!engine) return
    if (playingRef.current) {
      engine.pause()
      playingRef.current = false
      setIsPlaying(false)
    } else {
      setActiveYoutube(null)
      engine.play()
      playingRef.current = true
      setIsPlaying(true)
    }
  }, [])

  const selectTrack = React.useCallback((index: number, autoPlay = true) => {
    const engine = engineRef.current
    const safeIdx =
      ((index % LOFI_PLAYLIST.length) + LOFI_PLAYLIST.length) %
      LOFI_PLAYLIST.length
    indexRef.current = safeIdx
    setCurrentIndex(safeIdx)
    const shouldPlay = autoPlay || playingRef.current
    if (shouldPlay) {
      setActiveYoutube(null)
    }
    playingRef.current = shouldPlay
    setIsPlaying(shouldPlay)
    engine?.loadTrack(LOFI_PLAYLIST[safeIdx], shouldPlay)
  }, [])

  const nextTrack = React.useCallback(() => {
    selectTrack(indexRef.current + 1, playingRef.current)
  }, [selectTrack])

  const prevTrack = React.useCallback(() => {
    selectTrack(indexRef.current - 1, playingRef.current)
  }, [selectTrack])

  const seekTo = React.useCallback((targetSec: number) => {
    engineRef.current?.seek(targetSec)
  }, [])

  const skipBy = React.useCallback((deltaSec: number) => {
    setCurrentTime((prev) => {
      const next = prev + deltaSec
      engineRef.current?.seek(next)
      return Math.max(0, next)
    })
  }, [])

  const setVolume = React.useCallback((nextVol: number) => {
    const clamped = Math.max(0, Math.min(1, nextVol))
    setVolumeState(clamped)
    if (clamped > 0) {
      setIsMuted(false)
      engineRef.current?.setMuted(false)
    }
    engineRef.current?.setVolume(clamped)
    try {
      window.localStorage.setItem(VOLUME_STORAGE_KEY, String(clamped))
    } catch {
      // Ignore storage errors
    }
  }, [])

  const toggleMute = React.useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev
      engineRef.current?.setMuted(next)
      return next
    })
  }, [])

  const toggleYoutubeShuffle = React.useCallback(() => {
    setYoutubeShuffle((prev) => !prev)
  }, [])

  const playYoutube = React.useCallback(
    (item: YoutubeItem) => {
      pauseLofiInternal()
      setActiveYoutube(item)
    },
    [pauseLofiInternal]
  )

  const stepYoutube = React.useCallback(
    (direction: 1 | -1) => {
      const pool = [...savedYoutube, ...YOUTUBE_PRESETS]
      if (pool.length === 0) return

      setActiveYoutube((curr) => {
        if (pool.length === 1) return pool[0]
        if (youtubeShuffle) {
          const candidates = pool.filter((item) => item.id !== curr?.id)
          return (
            candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0]
          )
        }
        const currIdx = pool.findIndex((item) => item.id === curr?.id)
        const baseIdx = currIdx >= 0 ? currIdx : 0
        const nextIdx = (baseIdx + direction + pool.length) % pool.length
        return pool[nextIdx]
      })
    },
    [savedYoutube, youtubeShuffle]
  )

  const nextYoutube = React.useCallback(() => stepYoutube(1), [stepYoutube])
  const prevYoutube = React.useCallback(() => stepYoutube(-1), [stepYoutube])

  const stopYoutube = React.useCallback(() => {
    setActiveYoutube(null)
  }, [])

  const saveYoutubeItem = React.useCallback(
    (target: ParsedYoutubeTarget, customTitle?: string): YoutubeItem => {
      const key = target.playlistId ?? target.videoId ?? "item"
      const defaultTitle = target.playlistId
        ? `YouTube Playlist · ${target.playlistId.slice(0, 10)}`
        : `YouTube · ${target.videoId}`
      const item: YoutubeItem = {
        id: `yt-custom-${key}`,
        videoId: target.videoId,
        playlistId: target.playlistId,
        title: customTitle?.trim() || defaultTitle,
        channel: target.playlistId ? "Saved Playlist" : "Saved Video",
        isCustom: true,
      }
      setSavedYoutube((prev) => {
        const deduped = [item, ...prev.filter((x) => x.id !== item.id)]
        try {
          window.localStorage.setItem(YT_STORAGE_KEY, JSON.stringify(deduped))
        } catch {
          // Ignore storage errors
        }
        return deduped
      })
      return item
    },
    []
  )

  const removeYoutubeItem = React.useCallback((id: string) => {
    setSavedYoutube((prev) => {
      const next = prev.filter((item) => item.id !== id)
      try {
        window.localStorage.setItem(YT_STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage errors
      }
      return next
    })
    setActiveYoutube((curr) => (curr?.id === id ? null : curr))
  }, [])

  // Wire browser Media Session API for Lo-Fi MP3 (keyboard media keys & OS media widget)
  React.useEffect(() => {
    if (activeYoutube || typeof navigator === "undefined" || !("mediaSession" in navigator)) {
      return undefined
    }
    const track = LOFI_PLAYLIST[currentIndex]
    const ms = navigator.mediaSession
    if (typeof MediaMetadata !== "undefined") {
      ms.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: "Eric Dallan Portfolio · Lo-Fi",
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
        // Unsupported action in this browser
      }
    }

    safeSet("play", () => {
      if (!playingRef.current) togglePlay()
    })
    safeSet("pause", () => {
      if (playingRef.current) togglePlay()
    })
    safeSet("previoustrack", prevTrack)
    safeSet("nexttrack", nextTrack)
    safeSet("seekbackward", () => skipBy(-10))
    safeSet("seekforward", () => skipBy(10))

    return () => {
      safeSet("play", null)
      safeSet("pause", null)
      safeSet("previoustrack", null)
      safeSet("nexttrack", null)
      safeSet("seekbackward", null)
      safeSet("seekforward", null)
    }
  }, [activeYoutube, currentIndex, isPlaying, togglePlay, prevTrack, nextTrack, skipBy])

  const value = React.useMemo<LofiContextValue>(
    () => ({
      tracks: LOFI_PLAYLIST,
      currentIndex,
      currentTrack: LOFI_PLAYLIST[currentIndex],
      isPlaying,
      isLoading,
      currentTime,
      duration,
      volume,
      isMuted,
      togglePlay,
      nextTrack,
      prevTrack,
      selectTrack,
      skipBy,
      seekTo,
      setVolume,
      toggleMute,
      youtubePresets: YOUTUBE_PRESETS,
      savedYoutube,
      activeYoutube,
      youtubeNowPlaying,
      setYoutubeNowPlaying,
      youtubeControlsRef,
      youtubeShuffle,
      toggleYoutubeShuffle,
      playYoutube,
      nextYoutube,
      prevYoutube,
      stopYoutube,
      saveYoutubeItem,
      removeYoutubeItem,
    }),
    [
      currentIndex,
      isPlaying,
      isLoading,
      currentTime,
      duration,
      volume,
      isMuted,
      togglePlay,
      nextTrack,
      prevTrack,
      selectTrack,
      skipBy,
      seekTo,
      setVolume,
      toggleMute,
      savedYoutube,
      activeYoutube,
      youtubeNowPlaying,
      youtubeShuffle,
      toggleYoutubeShuffle,
      playYoutube,
      nextYoutube,
      prevYoutube,
      stopYoutube,
      saveYoutubeItem,
      removeYoutubeItem,
    ]
  )

  return <LofiContext.Provider value={value}>{children}</LofiContext.Provider>
}

export function useLofi() {
  const ctx = React.useContext(LofiContext)
  if (!ctx) {
    throw new Error("useLofi must be used within a LofiProvider")
  }
  return ctx
}
