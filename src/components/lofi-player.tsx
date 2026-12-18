import {
  HeadphonesIcon,
  ListMusicIcon,
  Loader2Icon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
  RotateCwIcon,
  SkipBackIcon,
  SkipForwardIcon,
  Volume2Icon,
  VolumeXIcon,
} from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { useLanguage } from "@/context/language-context"
import { useLofi } from "@/context/lofi-context"
import { UI_COPY } from "@/data/profile"

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
}

function PlaylistPopoverBody() {
  const { t } = useLanguage()
  const {
    tracks,
    currentIndex,
    currentTrack,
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
  } = useLofi()
  const copy = UI_COPY.lofiPlayer

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 shrink-0 rounded-full",
                isPlaying ? "bg-status-live" : "bg-muted-foreground/50"
              )}
            />
            <span className="truncate text-xs font-semibold text-foreground">
              {currentTrack.title}
            </span>
          </div>
          <span className="truncate text-[11px] text-muted-foreground">
            {currentTrack.artist} · {formatTime(duration)}
          </span>
        </div>
        <Badge
          variant="outline"
          className="shrink-0 border-brand-border bg-brand-soft text-[10px] text-brand"
        >
          {t(currentTrack.mood)}
        </Badge>
      </div>

      <div className="flex flex-col gap-1.5">
        <Slider
          value={[Math.min(currentTime, duration)]}
          max={Math.max(1, duration)}
          step={1}
          onValueChange={(vals) => {
            if (typeof vals[0] === "number") {
              seekTo(vals[0])
            }
          }}
          aria-label={t(copy.seekLabel)}
        />
        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground tabular-nums">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-1">
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={prevTrack}
          aria-label={t(copy.prev)}
        >
          <SkipBackIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={() => skipBy(-10)}
          aria-label={t(copy.rewind)}
        >
          <RotateCcwIcon />
        </Button>
        <Button
          variant={isPlaying ? "default" : "outline"}
          size="sm"
          onClick={togglePlay}
          className="min-w-20"
        >
          {isLoading ? (
            <Loader2Icon data-icon="inline-start" className="animate-spin" />
          ) : isPlaying ? (
            <PauseIcon data-icon="inline-start" />
          ) : (
            <PlayIcon data-icon="inline-start" />
          )}
          {isPlaying ? t(copy.pause) : t(copy.play)}
        </Button>
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={() => skipBy(10)}
          aria-label={t(copy.forward)}
        >
          <RotateCwIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={nextTrack}
          aria-label={t(copy.next)}
        >
          <SkipForwardIcon />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={toggleMute}
          aria-label={t(copy.volume)}
        >
          {isMuted || volume === 0 ? <VolumeXIcon /> : <Volume2Icon />}
        </Button>
        <Slider
          value={[isMuted ? 0 : Math.round(volume * 100)]}
          max={100}
          step={5}
          onValueChange={(vals) => {
            if (typeof vals[0] === "number") {
              setVolume(vals[0] / 100)
            }
          }}
          aria-label={t(copy.volume)}
        />
        <span className="w-7 text-right font-mono text-[10px] text-muted-foreground tabular-nums">
          {isMuted ? 0 : Math.round(volume * 100)}%
        </span>
      </div>

      <Separator />

      <div className="flex flex-col gap-1">
        <span className="text-[11px] font-medium text-muted-foreground">
          {t(copy.playlistHeading)} ({tracks.length})
        </span>
        <div className="flex flex-col gap-0.5">
          {tracks.map((track, idx) => {
            const isCurrent = idx === currentIndex
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => selectTrack(idx, true)}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors",
                  isCurrent
                    ? "bg-brand-soft text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={cn(
                      "font-mono text-[10px] tabular-nums",
                      isCurrent ? "text-brand" : "text-muted-foreground"
                    )}
                  >
                    0{idx + 1}
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate font-medium">{track.title}</span>
                    <span className="truncate text-[10px] text-muted-foreground">
                      {track.artist} · {t(track.mood)}
                    </span>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10px] text-muted-foreground tabular-nums">
                  {formatTime(track.durationSec)}
                </span>
              </button>
            )
          })}
        </div>
        <span className="pt-1 text-[10px] text-muted-foreground/80">
          CC BY-NC-ND · Internet Archive
        </span>
      </div>
    </div>
  )
}

export function SidebarLofiPlayer() {
  const { t } = useLanguage()
  const {
    currentTrack,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    togglePlay,
    nextTrack,
    prevTrack,
    skipBy,
  } = useLofi()
  const copy = UI_COPY.lofiPlayer
  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  return (
    <Popover>
      {/* Collapsed icon-rail trigger */}
      <div className="hidden justify-center group-data-[collapsible=icon]:flex">
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t(copy.title)}
            title={`${currentTrack.title} · ${isPlaying ? t(copy.playing) : t(copy.paused)}`}
            className={cn(isPlaying && "text-brand")}
          >
            <HeadphonesIcon />
          </Button>
        </PopoverTrigger>
      </div>

      {/* Expanded sidebar footer card */}
      <div
        className={cn(
          "flex flex-col gap-2 rounded-lg border p-2.5 transition-colors group-data-[collapsible=icon]:hidden",
          isPlaying
            ? "border-brand-border bg-brand-soft/45"
            : "border-border bg-card/80"
        )}
      >
        <div className="flex items-center justify-between gap-1.5">
          <div className="flex min-w-0 items-center gap-1.5">
            <HeadphonesIcon
              className={cn(
                "size-3.5 shrink-0",
                isPlaying ? "text-brand" : "text-muted-foreground"
              )}
            />
            <span className="truncate text-xs font-medium text-foreground">
              {currentTrack.title}
            </span>
          </div>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label={t(copy.playlistHeading)}
              title={t(copy.openPlaylist)}
              className="shrink-0 text-muted-foreground hover:text-foreground"
            >
              <ListMusicIcon />
            </Button>
          </PopoverTrigger>
        </div>

        <div className="flex items-center gap-2">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-brand transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="shrink-0 font-mono text-[10px] text-muted-foreground tabular-nums">
            {formatTime(currentTime)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-0.5">
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={prevTrack}
            aria-label={t(copy.prev)}
          >
            <SkipBackIcon />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => skipBy(-10)}
            aria-label={t(copy.rewind)}
          >
            <RotateCcwIcon />
          </Button>
          <Button
            variant={isPlaying ? "default" : "outline"}
            size="icon-xs"
            onClick={togglePlay}
            aria-label={isPlaying ? t(copy.pause) : t(copy.play)}
          >
            {isLoading ? (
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
            onClick={() => skipBy(10)}
            aria-label={t(copy.forward)}
          >
            <RotateCwIcon />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={nextTrack}
            aria-label={t(copy.next)}
          >
            <SkipForwardIcon />
          </Button>
        </div>
      </div>

      <PopoverContent side="right" align="end" sideOffset={10} className="w-76 p-3">
        <PlaylistPopoverBody />
      </PopoverContent>
    </Popover>
  )
}
