const VIDEO_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/
const PLAYLIST_ID_REGEX = /^[a-zA-Z0-9_-]{10,64}$/

export interface ParsedYoutubeTarget {
  videoId?: string
  playlistId?: string
}

/**
 * Extracts a YouTube video ID and/or playlist ID from watch, playlist,
 * short, live, embed, or youtu.be URLs — or from a raw video ID.
 */
export function parseYoutubeInput(input: string): ParsedYoutubeTarget | null {
  const trimmed = input.trim()
  if (!trimmed) {
    return null
  }

  if (VIDEO_ID_REGEX.test(trimmed)) {
    return { videoId: trimmed }
  }

  try {
    const normalized = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`
    const url = new URL(normalized)
    const host = url.hostname.replace(/^www\./, "").toLowerCase()

    const listParam = url.searchParams.get("list")
    const playlistId =
      listParam && PLAYLIST_ID_REGEX.test(listParam) ? listParam : undefined

    if (host === "youtu.be") {
      const candidate = url.pathname.split("/").filter(Boolean)[0] ?? ""
      const videoId = VIDEO_ID_REGEX.test(candidate) ? candidate : undefined
      return videoId || playlistId ? { videoId, playlistId } : null
    }

    if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "music.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      const vParam = url.searchParams.get("v")
      let videoId =
        vParam && VIDEO_ID_REGEX.test(vParam) ? vParam : undefined

      if (!videoId) {
        const segments = url.pathname.split("/").filter(Boolean)
        if (
          segments.length >= 2 &&
          ["embed", "live", "shorts", "v"].includes(segments[0]) &&
          VIDEO_ID_REGEX.test(segments[1])
        ) {
          videoId = segments[1]
        }
      }

      if (videoId || playlistId) {
        return { videoId, playlistId }
      }
    }
  } catch {
    return null
  }

  return null
}

export function buildYoutubeSearchUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query.trim())}`
}
