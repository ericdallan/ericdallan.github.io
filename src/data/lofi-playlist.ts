import type { LocalizedText } from "@/types/portfolio"

export interface LofiTrack {
  id: string
  title: string
  artist: string
  mood: LocalizedText
  bpm: number
  durationSec: number
  /**
   * Direct HTTPS MP3 stream (Creative Commons via Internet Archive)
   * or local file in `public/audio/`. Automatically falls back to the
   * built-in Web Audio synth if offline.
   */
  audioSrc: string
  chords: number[][]
  melody: (number | null)[]
  filterHz: number
}

export const LOFI_PLAYLIST: LofiTrack[] = [
  {
    id: "janevo-lofi-chill",
    title: "LoFi Chill Hip Hop",
    artist: "Janevo",
    mood: { en: "Warm Boom-Bap", id: "Boom-Bap Hangat" },
    bpm: 76,
    durationSec: 133,
    audioSrc:
      "https://archive.org/download/jamendo-498615/01-1977667-Janevo-LoFi%20Chill%20Hip%20Hop.mp3",
    chords: [
      [53, 57, 60, 64, 67],
      [52, 55, 59, 62, 67],
      [50, 53, 57, 60, 64],
      [48, 52, 55, 59, 62],
    ],
    melody: [76, null, 74, 72, null, 71, 69, null, 72, null, 74, 76, null, 72, null, null],
    filterHz: 1050,
  },
  {
    id: "slxt-sync-shuttle",
    title: "Shuttle",
    artist: "Slxt Sync",
    mood: { en: "Study & Focus", id: "Fokus & Kerja" },
    bpm: 74,
    durationSec: 283,
    audioSrc:
      "https://archive.org/download/jamendo-612992/01-2274653-Slxt%20Sync-Shuttle.mp3",
    chords: [
      [50, 54, 57, 61, 64],
      [47, 50, 54, 57, 61],
      [55, 59, 62, 66, 69],
      [45, 52, 55, 59, 61],
    ],
    melody: [73, null, 74, null, 78, 76, null, 73, 71, null, 74, null, 73, null, 69, null],
    filterHz: 920,
  },
  {
    id: "vibedepot-easy-hiphop",
    title: "Easy Hiphop",
    artist: "VibeDepot",
    mood: { en: "Relaxed Beat", id: "Beat Santai" },
    bpm: 80,
    durationSec: 120,
    audioSrc:
      "https://archive.org/download/jamendo-620715/01-2291891-VibeDepot-easy%20hiphop.mp3",
    chords: [
      [51, 55, 58, 62, 65],
      [48, 51, 55, 58, 62],
      [53, 56, 60, 63, 67],
      [46, 53, 56, 60, 62],
    ],
    melody: [74, 75, null, 79, null, 77, 74, null, 72, null, 75, 74, null, 70, null, null],
    filterHz: 1120,
  },
  {
    id: "slxt-sync-full-moon",
    title: "Full Moon",
    artist: "Slxt Sync",
    mood: { en: "Late Night", id: "Malam Tenang" },
    bpm: 72,
    durationSec: 270,
    audioSrc:
      "https://archive.org/download/jamendo-612992/03-2274652-Slxt%20Sync-full%20moon.mp3",
    chords: [
      [45, 48, 52, 55, 59],
      [53, 57, 60, 64, 67],
      [50, 53, 57, 60, 64],
      [52, 57, 59, 62, 64],
    ],
    melody: [72, null, 76, 74, null, 72, 69, null, 71, null, 72, null, 69, null, 67, null],
    filterHz: 980,
  },
  {
    id: "vibedepot-sweet-lofi",
    title: "Sweet Lofi",
    artist: "VibeDepot",
    mood: { en: "Mellow Keys", id: "Piano Lembut" },
    bpm: 75,
    durationSec: 185,
    audioSrc:
      "https://archive.org/download/jamendo-620715/04-2291888-VibeDepot-sweet%20lofi.mp3",
    chords: [
      [53, 57, 60, 64, 67],
      [50, 53, 57, 60, 64],
      [48, 52, 55, 59, 62],
      [55, 59, 62, 65, 69],
    ],
    melody: [76, null, 72, null, 74, 72, null, 69, 71, null, 72, null, 74, null, 72, null],
    filterHz: 1020,
  },
]
