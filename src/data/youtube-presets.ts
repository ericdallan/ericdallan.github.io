export interface YoutubeItem {
  id: string
  videoId?: string
  playlistId?: string
  title: string
  channel: string
  isCustom?: boolean
}

export const YOUTUBE_PRESETS: YoutubeItem[] = [
  {
    id: "yt-lofi-girl",
    videoId: "jfKfPfyJRdk",
    title: "lofi hip hop radio — beats to relax/study",
    channel: "Lofi Girl · 24/7 Live",
  },
  {
    id: "yt-synthwave",
    videoId: "4xDzrJKXOOY",
    title: "synthwave radio — beats to chill/game",
    channel: "Lofi Girl · 24/7 Live",
  },
  {
    id: "yt-chillhop",
    videoId: "5yx6BWlEVcY",
    title: "Chillhop Radio — jazzy & lofi beats",
    channel: "Chillhop Music · 24/7 Live",
  },
  {
    id: "yt-lofi-sleep",
    videoId: "rUxyKA_-grg",
    title: "lofi hip hop radio — beats to sleep/chill",
    channel: "Lofi Girl · 24/7 Live",
  },
]
