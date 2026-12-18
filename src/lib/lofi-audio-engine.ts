import type { LofiTrack } from "@/data/lofi-playlist"

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12)
}

export interface EngineCallbacks {
  onTimeUpdate: (currentSec: number, durationSec: number) => void
  onTrackEnded: () => void
  onLoadingChange?: (loading: boolean) => void
  onError?: () => void
}

/**
 * Hybrid lo-fi audio player:
 * - Plays native HTML5 <audio> whenever a track defines `audioSrc`.
 * - Falls back seamlessly to a warm procedural Web Audio lo-fi synth
 *   (detuned Rhodes chords, soft bass, boom-bap drums, subtle vinyl warmth).
 */
export class LofiAudioEngine {
  private track: LofiTrack
  private callbacks: EngineCallbacks
  private isPlaying = false
  private volume = 0.45
  private muted = false

  // HTML5 Audio mode
  private audioEl: HTMLAudioElement | null = null

  // Web Audio Synth mode
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private noiseBuffer: AudioBuffer | null = null
  private vinylSource: AudioBufferSourceNode | null = null
  private stepTimer: number | null = null
  private clockTimer: number | null = null
  private currentTimeSec = 0
  private lastTickMs = 0
  private currentStep = 0

  constructor(initialTrack: LofiTrack, callbacks: EngineCallbacks) {
    this.track = initialTrack
    this.callbacks = callbacks
  }

  public loadTrack(track: LofiTrack, shouldPlay: boolean) {
    this.stopAllInternal()
    this.track = track
    this.currentTimeSec = 0
    this.currentStep = 0
    this.callbacks.onTimeUpdate(0, track.durationSec)

    if (shouldPlay) {
      this.play()
    }
  }

  public play() {
    if (this.isPlaying) {
      return
    }
    this.isPlaying = true

    if (this.track.audioSrc) {
      this.startHtmlAudio()
    } else {
      this.startSynth()
    }
  }

  public pause() {
    if (!this.isPlaying) {
      return
    }
    this.isPlaying = false
    this.callbacks.onLoadingChange?.(false)

    if (this.audioEl) {
      this.audioEl.pause()
    }
    this.stopSynthTimers()
    this.stopVinyl()
  }

  public seek(targetSec: number) {
    const duration = this.getDuration()
    const clamped = Math.max(0, Math.min(duration, targetSec))
    this.currentTimeSec = clamped

    if (this.audioEl && this.track.audioSrc) {
      if (Number.isFinite(this.audioEl.duration)) {
        this.audioEl.currentTime = clamped
      }
    } else {
      const sixteenthSec = 60 / this.track.bpm / 4
      this.currentStep = Math.floor(clamped / sixteenthSec)
      this.lastTickMs = performance.now()
    }

    this.callbacks.onTimeUpdate(clamped, duration)
  }

  public setVolume(nextVolume: number) {
    this.volume = Math.max(0, Math.min(1, nextVolume))
    this.applyGain()
  }

  public setMuted(nextMuted: boolean) {
    this.muted = nextMuted
    this.applyGain()
  }

  public getDuration(): number {
    if (
      this.audioEl &&
      this.track.audioSrc &&
      Number.isFinite(this.audioEl.duration) &&
      this.audioEl.duration > 0
    ) {
      return this.audioEl.duration
    }
    return this.track.durationSec
  }

  public dispose() {
    this.stopAllInternal()
    if (this.ctx) {
      void this.ctx.close()
      this.ctx = null
      this.masterGain = null
      this.noiseBuffer = null
    }
  }

  private getEffectiveVolume(): number {
    return this.muted ? 0 : this.volume
  }

  private applyGain() {
    const gain = this.getEffectiveVolume()
    if (this.audioEl) {
      this.audioEl.volume = gain
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(gain * 0.55, this.ctx.currentTime, 0.04)
    }
  }

  private stopAllInternal() {
    this.isPlaying = false
    this.callbacks.onLoadingChange?.(false)
    this.stopSynthTimers()
    this.stopVinyl()
    if (this.audioEl) {
      this.audioEl.pause()
      this.audioEl.removeAttribute("src")
      this.audioEl.load()
      this.audioEl = null
    }
  }

  private startHtmlAudio() {
    if (!this.track.audioSrc) {
      return
    }
    const trackSrc = this.track.audioSrc
    if (!this.audioEl) {
      const audio = new Audio()
      audio.preload = "none"
      audio.src = trackSrc
      audio.volume = this.getEffectiveVolume()
      audio.addEventListener("loadstart", () => {
        if (this.audioEl === audio && this.isPlaying) {
          this.callbacks.onLoadingChange?.(true)
        }
      })
      audio.addEventListener("waiting", () => {
        if (this.audioEl === audio && this.isPlaying) {
          this.callbacks.onLoadingChange?.(true)
        }
      })
      audio.addEventListener("playing", () => {
        if (this.audioEl === audio) {
          this.callbacks.onLoadingChange?.(false)
        }
      })
      audio.addEventListener("loadedmetadata", () => {
        if (this.audioEl === audio) {
          if (this.currentTimeSec > 0 && Number.isFinite(audio.duration)) {
            audio.currentTime = Math.min(this.currentTimeSec, audio.duration)
          }
          this.callbacks.onTimeUpdate(audio.currentTime, this.getDuration())
        }
      })
      audio.addEventListener("timeupdate", () => {
        if (this.audioEl === audio) {
          this.currentTimeSec = audio.currentTime
          this.callbacks.onTimeUpdate(audio.currentTime, this.getDuration())
        }
      })
      audio.addEventListener("ended", () => {
        if (this.audioEl === audio) {
          this.isPlaying = false
          this.callbacks.onLoadingChange?.(false)
          this.callbacks.onTrackEnded()
        }
      })
      audio.addEventListener("error", () => {
        if (this.audioEl !== audio) {
          return
        }
        // Gracefully fall back to built-in Web Audio synth if offline/blocked
        this.audioEl = null
        this.callbacks.onLoadingChange?.(false)
        if (this.isPlaying) {
          this.startSynth()
        }
        this.callbacks.onError?.()
      })
      this.audioEl = audio
    }

    const activeAudio = this.audioEl
    activeAudio.volume = this.getEffectiveVolume()
    this.callbacks.onLoadingChange?.(true)
    void activeAudio.play().catch((err: unknown) => {
      if (this.audioEl !== activeAudio) {
        return
      }
      const errName =
        err && typeof err === "object" && "name" in err
          ? String((err as { name?: unknown }).name)
          : ""
      if (errName === "AbortError") {
        this.callbacks.onLoadingChange?.(false)
        return
      }
      this.audioEl = null
      this.callbacks.onLoadingChange?.(false)
      if (this.isPlaying) {
        this.startSynth()
      }
    })
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === "undefined") {
      return null
    }
    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext
      if (!AudioCtor) {
        return null
      }
      this.ctx = new AudioCtor()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = this.getEffectiveVolume() * 0.55
      this.masterGain.connect(this.ctx.destination)
      this.noiseBuffer = this.createNoiseBuffer(this.ctx)
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume()
    }
    return this.ctx
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 2
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < length; i += 1) {
      // Gentle pink-tinted noise with occasional subtle vinyl pop
      const pop = Math.random() < 0.0005 ? (Math.random() - 0.5) * 0.6 : 0
      data[i] = (Math.random() * 2 - 1) * 0.25 + pop
    }
    return buffer
  }

  private startVinyl(ctx: AudioContext) {
    if (!this.noiseBuffer || !this.masterGain || this.vinylSource) {
      return
    }
    const source = ctx.createBufferSource()
    source.buffer = this.noiseBuffer
    source.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = "bandpass"
    filter.frequency.value = 1800
    filter.Q.value = 0.8

    const gain = ctx.createGain()
    gain.gain.value = 0.032

    source.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)
    source.start()
    this.vinylSource = source
  }

  private stopVinyl() {
    if (this.vinylSource) {
      try {
        this.vinylSource.stop()
      } catch {
        // Already stopped
      }
      this.vinylSource.disconnect()
      this.vinylSource = null
    }
  }

  private startSynth() {
    const ctx = this.ensureAudioContext()
    if (!ctx) {
      return
    }

    this.applyGain()
    this.startVinyl(ctx)

    const sixteenthMs = (60 / this.track.bpm / 4) * 1000
    this.lastTickMs = performance.now()

    this.triggerStep(ctx, this.currentStep)
    this.currentStep += 1

    this.stepTimer = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx) {
        return
      }
      this.triggerStep(this.ctx, this.currentStep)
      this.currentStep += 1
    }, sixteenthMs)

    this.clockTimer = window.setInterval(() => {
      if (!this.isPlaying) {
        return
      }
      const now = performance.now()
      const dt = (now - this.lastTickMs) / 1000
      this.lastTickMs = now
      this.currentTimeSec += dt

      if (this.currentTimeSec >= this.track.durationSec) {
        this.currentTimeSec = this.track.durationSec
        this.callbacks.onTimeUpdate(this.currentTimeSec, this.track.durationSec)
        this.pause()
        this.callbacks.onTrackEnded()
        return
      }
      this.callbacks.onTimeUpdate(this.currentTimeSec, this.track.durationSec)
    }, 250)
  }

  private stopSynthTimers() {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer)
      this.stepTimer = null
    }
    if (this.clockTimer !== null) {
      window.clearInterval(this.clockTimer)
      this.clockTimer = null
    }
  }

  private triggerStep(ctx: AudioContext, step: number) {
    if (!this.masterGain) {
      return
    }
    const t = ctx.currentTime + 0.02
    const stepInBar = step % 16
    const barIndex = Math.floor(step / 16) % this.track.chords.length
    const chord = this.track.chords[barIndex]

    // Warm Rhodes chord on beat 1 of each bar (and gentle ghost swell on beat 3.5)
    if (stepInBar === 0) {
      this.playRhodesChord(ctx, chord, t, 2.5, 0.22)
      this.playBassNote(ctx, chord[0] - 12, t, 1.9, 0.24)
    } else if (stepInBar === 10) {
      this.playRhodesChord(ctx, chord.slice(1), t, 1.1, 0.09)
    }

    // Soft melody chime on half-beats (every other bar for breathing room)
    const note = this.track.melody[step % this.track.melody.length]
    if (note !== null && stepInBar % 2 === 0 && Math.floor(step / 32) % 2 === 0) {
      this.playMelodyBell(ctx, note, t, 0.9, 0.07)
    }

    // Mellow boom-bap drum pattern
    if (stepInBar === 0 || stepInBar === 7 || stepInBar === 10) {
      this.playKick(ctx, t, stepInBar === 0 ? 0.38 : 0.24)
    }
    if (stepInBar === 4 || stepInBar === 12) {
      this.playSnare(ctx, t, 0.16)
    }
    if (stepInBar % 2 === 0) {
      this.playHat(ctx, t, stepInBar % 4 === 0 ? 0.05 : 0.03)
    }
  }

  private playRhodesChord(
    ctx: AudioContext,
    midiNotes: number[],
    startTime: number,
    duration: number,
    level: number
  ) {
    if (!this.masterGain) return

    const filter = ctx.createBiquadFilter()
    filter.type = "lowpass"
    filter.frequency.setValueAtTime(this.track.filterHz, startTime)
    filter.frequency.exponentialRampToValueAtTime(420, startTime + duration)
    filter.Q.value = 1.1

    const env = ctx.createGain()
    env.gain.setValueAtTime(0.0001, startTime)
    env.gain.linearRampToValueAtTime(level, startTime + 0.045)
    env.gain.exponentialRampToValueAtTime(0.0008, startTime + duration)

    filter.connect(env)
    env.connect(this.masterGain)

    const voiceScale = 1 / Math.max(1, midiNotes.length)
    for (const midi of midiNotes) {
      const osc = ctx.createOscillator()
      osc.type = "triangle"
      osc.frequency.value = midiToFreq(midi)
      osc.detune.value = (Math.random() - 0.5) * 7

      const subGain = ctx.createGain()
      subGain.gain.value = voiceScale
      osc.connect(subGain)
      subGain.connect(filter)

      osc.start(startTime)
      osc.stop(startTime + duration + 0.05)
    }
  }

  private playBassNote(
    ctx: AudioContext,
    midi: number,
    startTime: number,
    duration: number,
    level: number
  ) {
    if (!this.masterGain) return
    const osc = ctx.createOscillator()
    osc.type = "sine"
    osc.frequency.value = midiToFreq(midi)

    const env = ctx.createGain()
    env.gain.setValueAtTime(0.0001, startTime)
    env.gain.linearRampToValueAtTime(level, startTime + 0.03)
    env.gain.exponentialRampToValueAtTime(0.0008, startTime + duration)

    osc.connect(env)
    env.connect(this.masterGain)
    osc.start(startTime)
    osc.stop(startTime + duration + 0.05)
  }

  private playMelodyBell(
    ctx: AudioContext,
    midi: number,
    startTime: number,
    duration: number,
    level: number
  ) {
    if (!this.masterGain) return
    const osc = ctx.createOscillator()
    osc.type = "sine"
    osc.frequency.value = midiToFreq(midi)

    const env = ctx.createGain()
    env.gain.setValueAtTime(0.0001, startTime)
    env.gain.linearRampToValueAtTime(level, startTime + 0.025)
    env.gain.exponentialRampToValueAtTime(0.0008, startTime + duration)

    osc.connect(env)
    env.connect(this.masterGain)
    osc.start(startTime)
    osc.stop(startTime + duration + 0.05)
  }

  private playKick(ctx: AudioContext, startTime: number, level: number) {
    if (!this.masterGain) return
    const osc = ctx.createOscillator()
    osc.type = "sine"
    osc.frequency.setValueAtTime(115, startTime)
    osc.frequency.exponentialRampToValueAtTime(42, startTime + 0.11)

    const env = ctx.createGain()
    env.gain.setValueAtTime(level, startTime)
    env.gain.exponentialRampToValueAtTime(0.001, startTime + 0.16)

    osc.connect(env)
    env.connect(this.masterGain)
    osc.start(startTime)
    osc.stop(startTime + 0.18)
  }

  private playSnare(ctx: AudioContext, startTime: number, level: number) {
    if (!this.masterGain || !this.noiseBuffer) return
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuffer

    const filter = ctx.createBiquadFilter()
    filter.type = "bandpass"
    filter.frequency.value = 1750
    filter.Q.value = 1.2

    const env = ctx.createGain()
    env.gain.setValueAtTime(level, startTime)
    env.gain.exponentialRampToValueAtTime(0.001, startTime + 0.085)

    src.connect(filter)
    filter.connect(env)
    env.connect(this.masterGain)
    src.start(startTime)
    src.stop(startTime + 0.095)
  }

  private playHat(ctx: AudioContext, startTime: number, level: number) {
    if (!this.masterGain || !this.noiseBuffer) return
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuffer

    const filter = ctx.createBiquadFilter()
    filter.type = "highpass"
    filter.frequency.value = 6800

    const env = ctx.createGain()
    env.gain.setValueAtTime(level, startTime)
    env.gain.exponentialRampToValueAtTime(0.001, startTime + 0.028)

    src.connect(filter)
    filter.connect(env)
    env.connect(this.masterGain)
    src.start(startTime)
    src.stop(startTime + 0.035)
  }
}
