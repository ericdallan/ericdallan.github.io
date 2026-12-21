import * as React from "react"
import {
  ExternalLinkIcon,
  HeadphonesIcon,
  ListMusicIcon,
  Loader2Icon,
  PauseIcon,
  PlayIcon,
  PlusIcon,
  RotateCcwIcon,
  RotateCwIcon,
  SearchIcon,
  ShuffleIcon,
  SkipBackIcon,
  SkipForwardIcon,
  Trash2Icon,
  TvIcon,
  Volume2Icon,
  VolumeXIcon,
  XIcon,
} from "lucide-react"
import { cn } from "cn"
import { toast } from "sonner"

import { YoutubeEmbedPlayer } from "@/components/youtube-embed-player"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/context/language-context"
import { useLofi } from "@/context/lofi-context"
import { UI_COPY } from "@/data/profile"
import {
  buildYoutubeSearchUrl,
  parseYoutubeInput,
} from "@/lib/youtube"

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
}

function LofiMp3Panel() {
  const { t } = useLanguage()
  const {
    tracks,
    currentIndex,
    currentTrack,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    togglePlay,
    nextTrack,
    prevTrack,
    selectTrack,
    skipBy,
    seekTo,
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

function YoutubePanel() {
  const { locale, t } = useLanguage()
  const {
    youtubePresets,
    savedYoutube,
    activeYoutube,
    youtubeShuffle,
    toggleYoutubeShuffle,
    playYoutube,
    stopYoutube,
    saveYoutubeItem,
    removeYoutubeItem,
  } = useLofi()
  const copy = UI_COPY.lofiPlayer

  const [query, setQuery] = React.useState("")
  const [customLabel, setCustomLabel] = React.useState("")

  const parsedTarget = parseYoutubeInput(query)
  const normalizedFilter = query.trim().toLowerCase()

  const allItems = [...savedYoutube, ...youtubePresets]
  const visibleItems =
    !parsedTarget && normalizedFilter
      ? allItems.filter(
          (item) =>
            item.title.toLowerCase().includes(normalizedFilter) ||
            item.channel.toLowerCase().includes(normalizedFilter)
        )
      : allItems

  const handlePlayUrl = (andSave: boolean) => {
    if (!parsedTarget) {
      return
    }
    const key = parsedTarget.playlistId ?? parsedTarget.videoId ?? "item"
    const defaultTitle = parsedTarget.playlistId
      ? `YouTube Playlist · ${parsedTarget.playlistId.slice(0, 10)}`
      : `YouTube · ${parsedTarget.videoId}`
    const item = andSave
      ? saveYoutubeItem(parsedTarget, customLabel)
      : {
          id: `yt-direct-${key}`,
          videoId: parsedTarget.videoId,
          playlistId: parsedTarget.playlistId,
          title: customLabel.trim() || defaultTitle,
          channel: parsedTarget.playlistId
            ? "YouTube Playlist"
            : "YouTube Video",
        }
    playYoutube(item)
    if (andSave) {
      toast.success(t(copy.ytSavedToast))
    }
    setQuery("")
    setCustomLabel("")
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-col gap-1.5">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && parsedTarget) {
              event.preventDefault()
              handlePlayUrl(false)
            }
          }}
          placeholder={t(copy.ytInputPlaceholder)}
          className="h-8 text-xs"
        />

        {parsedTarget ? (
          <div className="flex flex-col gap-1.5 rounded-md border border-brand-border bg-brand-soft/40 p-2">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <Badge
                variant="outline"
                className="border-brand-border bg-background font-mono text-[10px] text-brand"
              >
                {parsedTarget.playlistId
                  ? locale === "en"
                    ? "Playlist detected"
                    : "Playlist terdeteksi"
                  : locale === "en"
                    ? "Video detected"
                    : "Video terdeteksi"}
              </Badge>
              <span className="truncate font-mono text-[10px] text-muted-foreground">
                {parsedTarget.playlistId ?? parsedTarget.videoId}
              </span>
            </div>
            <Input
              value={customLabel}
              onChange={(event) => setCustomLabel(event.target.value)}
              placeholder={t(copy.ytTitlePlaceholder)}
              className="h-7 bg-background text-xs"
            />
            <div className="flex items-center gap-1.5">
              <Button
                size="xs"
                className="flex-1"
                onClick={() => handlePlayUrl(false)}
              >
                <PlayIcon data-icon="inline-start" />
                {t(copy.play)}
              </Button>
              <Button
                variant="outline"
                size="xs"
                onClick={() => handlePlayUrl(true)}
              >
                <PlusIcon data-icon="inline-start" />
                {t(copy.ytSave)}
              </Button>
            </div>
          </div>
        ) : normalizedFilter ? (
          <Button
            variant="outline"
            size="xs"
            asChild
            className="w-full justify-between"
          >
            <a
              href={buildYoutubeSearchUrl(query)}
              target="_blank"
              rel="noreferrer"
            >
              <span className="inline-flex items-center gap-1.5 truncate">
                <SearchIcon className="size-3" />
                <span className="truncate">
                  {locale === "en"
                    ? `Search "${query.trim()}" on YouTube`
                    : `Cari "${query.trim()}" di YouTube`}
                </span>
              </span>
              <ExternalLinkIcon data-icon="inline-end" />
            </a>
          </Button>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
        <span>{t(copy.ytAutoNextHint)}</span>
        <Button
          variant="outline"
          size="xs"
          onClick={toggleYoutubeShuffle}
          className={cn(
            "gap-1",
            youtubeShuffle && "border-brand-border bg-brand-soft text-brand"
          )}
        >
          <ShuffleIcon data-icon="inline-start" />
          {youtubeShuffle ? t(copy.ytShuffleOn) : t(copy.ytShuffleOff)}
        </Button>
      </div>

      {activeYoutube && (
        <div className="flex items-center justify-between gap-2 rounded-md border border-brand-border bg-brand-soft/50 px-2.5 py-1.5 text-xs">
          <span className="truncate font-medium text-foreground">
            {activeYoutube.title}
          </span>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={stopYoutube}
            aria-label={t(copy.ytStop)}
          >
            <XIcon />
          </Button>
        </div>
      )}

      <Separator />

      <div className="flex max-h-44 flex-col gap-0.5 overflow-y-auto">
        {visibleItems.length === 0 ? (
          <p className="py-3 text-center text-xs text-muted-foreground">
            {t(copy.ytNoMatch)}
          </p>
        ) : (
          visibleItems.map((item) => {
            const isCurrent = activeYoutube?.id === item.id
            return (
              <div
                key={item.id}
                className={cn(
                  "flex items-center justify-between gap-1 rounded-md px-2 py-1.5 text-xs transition-colors",
                  isCurrent
                    ? "bg-brand-soft text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                <button
                  type="button"
                  onClick={() => playYoutube(item)}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                >
                  <TvIcon
                    className={cn(
                      "size-3.5 shrink-0",
                      isCurrent ? "text-brand" : "text-muted-foreground"
                    )}
                  />
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate font-medium">{item.title}</span>
                    <span className="truncate text-[10px] text-muted-foreground">
                      {item.channel}
                    </span>
                  </div>
                </button>
                {item.isCustom && (
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    onClick={() => removeYoutubeItem(item.id)}
                    aria-label="Remove"
                    className="shrink-0 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2Icon />
                  </Button>
                )}
              </div>
            )
          })
        )}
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
    volume,
    isMuted,
    togglePlay,
    nextTrack,
    prevTrack,
    skipBy,
    seekTo,
    setVolume,
    toggleMute,
    activeYoutube,
    youtubeShuffle,
    toggleYoutubeShuffle,
    nextYoutube,
    prevYoutube,
    stopYoutube,
  } = useLofi()
  const copy = UI_COPY.lofiPlayer
  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0
  const anyActive = isPlaying || Boolean(activeYoutube)

  const playlistTriggerButton = (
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
  )

  return (
    <Popover>
      {/* Collapsed icon-rail trigger */}
      <div className="hidden justify-center group-data-[collapsible=icon]:flex">
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t(copy.title)}
            title={
              activeYoutube
                ? `YouTube · ${activeYoutube.title}`
                : `${currentTrack.title} · ${isPlaying ? t(copy.playing) : t(copy.paused)}`
            }
            className={cn(anyActive && "text-brand")}
          >
            <HeadphonesIcon />
          </Button>
        </PopoverTrigger>
      </div>

      {/* Unified sidebar audio player: YouTube audio-first mode OR Lo-Fi MP3 mode */}
      {activeYoutube ? (
        <YoutubeEmbedPlayer
          item={activeYoutube}
          volume={volume}
          isMuted={isMuted}
          onToggleMute={toggleMute}
          shuffle={youtubeShuffle}
          onToggleShuffle={toggleYoutubeShuffle}
          onNextItem={nextYoutube}
          onPrevItem={prevYoutube}
          onStop={stopYoutube}
          playlistTrigger={playlistTriggerButton}
          playLabel={t(copy.play)}
          pauseLabel={t(copy.pause)}
          rewindLabel={t(copy.rewind)}
          forwardLabel={t(copy.forward)}
          stopLabel={t(copy.ytStop)}
          shuffleLabel={
            youtubeShuffle ? t(copy.ytShuffleOn) : t(copy.ytShuffleOff)
          }
          nextLabel={t(copy.next)}
          prevLabel={t(copy.prev)}
        />
      ) : (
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
            {playlistTriggerButton}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex h-3 flex-1 items-center">
              <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-brand transition-all duration-200"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              {duration > 0 && (
                <input
                  type="range"
                  min={0}
                  max={duration}
                  step={1}
                  value={Math.min(currentTime, duration)}
                  onChange={(e) => seekTo(Number.parseFloat(e.target.value))}
                  aria-label="Seek Lo-Fi audio"
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                />
              )}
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
      )}

      <PopoverContent side="right" align="end" sideOffset={10} className="w-80 p-3">
        <Tabs
          defaultValue={activeYoutube ? "youtube" : "lofi"}
          className="flex flex-col gap-3"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="lofi" className="text-xs">
              {t(copy.lofiTab)}
            </TabsTrigger>
            <TabsTrigger value="youtube" className="text-xs">
              YouTube
            </TabsTrigger>
          </TabsList>

          <TabsContent value="lofi" className="mt-0">
            <LofiMp3Panel />
          </TabsContent>

          <TabsContent value="youtube" className="mt-0">
            <YoutubePanel />
          </TabsContent>
        </Tabs>

        <Separator className="my-2.5" />

        {/* Shared Volume Control (controls both Lo-Fi MP3 and YouTube audio) */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={toggleMute}
            aria-label={t(copy.volume)}
            title={t(copy.volume)}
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
          <span className="w-8 text-right font-mono text-[10px] text-muted-foreground tabular-nums">
            {isMuted ? 0 : Math.round(volume * 100)}%
          </span>
        </div>
      </PopoverContent>
    </Popover>
  )
}
