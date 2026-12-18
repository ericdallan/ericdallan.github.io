import * as React from "react"

import { LOFI_PLAYLIST, type LofiTrack } from "@/data/lofi-playlist"
import { LofiAudioEngine } from "@/lib/lofi-audio-engine"

const VOLUME_STORAGE_KEY = "ed_lofi_volume"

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

export function LofiProvider({ children }: { children: React.ReactNode }) {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [isPlaying, setIsPlaying] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)
  const [currentTime, setCurrentTime] = React.useState(0)
  const [duration, setDuration] = React.useState(LOFI_PLAYLIST[0].durationSec)
  const [volume, setVolumeState] = React.useState<number>(readStoredVolume)
  const [isMuted, setIsMuted] = React.useState(false)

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

  const togglePlay = React.useCallback(() => {
    const engine = engineRef.current
    if (!engine) return
    if (playingRef.current) {
      engine.pause()
      playingRef.current = false
      setIsPlaying(false)
    } else {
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
