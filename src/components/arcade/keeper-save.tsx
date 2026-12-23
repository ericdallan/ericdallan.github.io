import * as React from "react"
import { PlayIcon, RotateCcwIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

type GameStatus = "idle" | "playing" | "gameover"
type PovMode = "penalty" | "freekick"
type IncomingType = "driven" | "finesse" | "dipping" | "panenka"

interface KeeperBanner {
  text: string
  color: string
  ttl: number
}

interface KeeperWorld {
  mode: PovMode
  // Player gloves position (full 2D goal face)
  gloveX: number
  gloveY: number
  gloveFlash: number
  // Incoming shot state
  phase: "windup" | "flight" | "cooldown"
  phaseTimer: number
  shotType: IncomingType
  shotT: number
  shotSpeed: number
  startX: number
  startY: number
  targetX: number
  targetY: number
  curveX: number
  arcLift: number
  ballX: number
  ballY: number
  ballScale: number
  ballRot: number
  wallX: number
  // Score & lives
  saves: number
  streak: number
  score: number
  lives: number
  banner: KeeperBanner | null
}

const CANVAS_W = 520
const CANVAS_H = 300
const FRAME_LEFT = 36
const FRAME_RIGHT = CANVAS_W - 36
const FRAME_TOP = 24
const FRAME_BOTTOM = CANVAS_H - 22
const STRIKER_X = CANVAS_W / 2
const STRIKER_Y = 136
const MAX_LIVES = 3
const BEST_KEY = "ed_keeper_best"

function readBest(): number {
  try {
    const raw = window.localStorage.getItem(BEST_KEY)
    const parsed = raw ? Number.parseInt(raw, 10) : 0
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  } catch {
    return 0
  }
}

function saveBest(val: number): void {
  try {
    window.localStorage.setItem(BEST_KEY, String(val))
  } catch {
    // Ignore storage errors
  }
}

function createInitialWorld(mode: PovMode): KeeperWorld {
  return {
    mode,
    gloveX: CANVAS_W / 2,
    gloveY: CANVAS_H / 2 + 24,
    gloveFlash: 0,
    phase: "windup",
    phaseTimer: 36,
    shotType: "finesse",
    shotT: 0,
    shotSpeed: 0.028,
    startX: STRIKER_X,
    startY: STRIKER_Y,
    targetX: CANVAS_W / 2,
    targetY: CANVAS_H / 2,
    curveX: 0,
    arcLift: 24,
    ballX: STRIKER_X,
    ballY: STRIKER_Y,
    ballScale: 0.34,
    ballRot: 0,
    wallX: CANVAS_W / 2 - 46,
    saves: 0,
    streak: 0,
    score: 0,
    lives: MAX_LIVES,
    banner: null,
  }
}

function queueNextShot(w: KeeperWorld): void {
  const types: IncomingType[] = ["driven", "finesse", "dipping", "panenka"]
  const shotType = types[Math.floor(Math.random() * types.length)]
  const speedScale = Math.min(0.014, w.saves * 0.0011)

  w.shotType = shotType
  w.shotT = 0
  w.startX = STRIKER_X + (w.mode === "freekick" ? (Math.random() - 0.5) * 34 : 0)
  w.startY = w.mode === "freekick" ? 124 : STRIKER_Y
  w.ballX = w.startX
  w.ballY = w.startY
  w.ballScale = 0.34

  const padX = 56
  const padY = 44
  w.targetX =
    shotType === "panenka"
      ? CANVAS_W / 2 + (Math.random() - 0.5) * 110
      : FRAME_LEFT + padX + Math.random() * (FRAME_RIGHT - FRAME_LEFT - padX * 2)

  if (shotType === "driven") {
    w.targetY = FRAME_BOTTOM - 32 - Math.random() * 58
    w.shotSpeed = 0.034 + speedScale
    w.curveX = (Math.random() - 0.5) * 40
    w.arcLift = 6
  } else if (shotType === "finesse") {
    w.targetY = FRAME_TOP + padY + Math.random() * (FRAME_BOTTOM - FRAME_TOP - padY * 2)
    w.shotSpeed = 0.026 + speedScale
    w.curveX = (Math.random() < 0.5 ? -1 : 1) * (75 + Math.random() * 45)
    w.arcLift = 26
  } else if (shotType === "dipping") {
    w.targetY = FRAME_TOP + 34 + Math.random() * 90
    w.shotSpeed = 0.024 + speedScale
    w.curveX = (Math.random() - 0.5) * 55
    w.arcLift = 86
  } else {
    // Panenka chip
    w.targetY = FRAME_TOP + 42 + Math.random() * 64
    w.shotSpeed = 0.017 + speedScale * 0.5
    w.curveX = (Math.random() - 0.5) * 20
    w.arcLift = 104
  }

  if (w.mode === "freekick") {
    w.wallX = Math.random() < 0.5 ? CANVAS_W / 2 - 74 : CANVAS_W / 2 + 12
  }
}

export function KeeperSave() {
  const { locale } = useLanguage()
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const worldRef = React.useRef<KeeperWorld>(createInitialWorld("penalty"))
  const statusRef = React.useRef<GameStatus>("idle")
  const keysRef = React.useRef<Set<string>>(new Set())

  const [mode, setMode] = React.useState<PovMode>("penalty")
  const [status, setStatus] = React.useState<GameStatus>("idle")
  const [score, setScore] = React.useState(0)
  const [saves, setSaves] = React.useState(0)
  const [streak, setStreak] = React.useState(0)
  const [lives, setLives] = React.useState(MAX_LIVES)
  const [best, setBest] = React.useState<number>(readBest)

  const startGame = React.useCallback(
    (nextMode?: PovMode) => {
      const activeMode = nextMode ?? mode
      const fresh = createInitialWorld(activeMode)
      queueNextShot(fresh)
      worldRef.current = fresh
      statusRef.current = "playing"
      setStatus("playing")
      setScore(0)
      setSaves(0)
      setStreak(0)
      setLives(MAX_LIVES)
    },
    [mode]
  )

  const handleModeSwitch = (nextMode: PovMode) => {
    setMode(nextMode)
    if (statusRef.current === "playing") {
      startGame(nextMode)
    } else {
      worldRef.current = createInitialWorld(nextMode)
    }
  }

  // Optional keyboard glove control (WASD / Arrow keys) alongside mouse/touch
  React.useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(
          e.key
        )
      ) {
        keysRef.current.add(e.key.toLowerCase())
      }
    }
    const onUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase())
    }
    window.addEventListener("keydown", onDown)
    window.addEventListener("keyup", onUp)
    return () => {
      window.removeEventListener("keydown", onDown)
      window.removeEventListener("keyup", onUp)
    }
  }, [])

  // Main POV loop
  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext("2d")
    if (!ctx) return undefined

    let rafId = 0

    const step = () => {
      const w = worldRef.current
      const isPlaying = statusRef.current === "playing"

      // Keyboard movement support
      if (isPlaying) {
        const keys = keysRef.current
        const moveStep = 7.5
        if (keys.has("arrowleft") || keys.has("a")) w.gloveX -= moveStep
        if (keys.has("arrowright") || keys.has("d")) w.gloveX += moveStep
        if (keys.has("arrowup") || keys.has("w")) w.gloveY -= moveStep
        if (keys.has("arrowdown") || keys.has("s")) w.gloveY += moveStep
        w.gloveX = Math.max(FRAME_LEFT + 22, Math.min(FRAME_RIGHT - 22, w.gloveX))
        w.gloveY = Math.max(FRAME_TOP + 22, Math.min(FRAME_BOTTOM - 22, w.gloveY))
      }

      if (w.gloveFlash > 0) {
        w.gloveFlash = Math.max(0, w.gloveFlash - 0.08)
      }

      if (w.banner) {
        w.banner =
          w.banner.ttl > 1 ? { ...w.banner, ttl: w.banner.ttl - 1 } : null
      }

      if (isPlaying) {
        if (w.phase === "windup") {
          w.phaseTimer -= 1
          if (w.phaseTimer <= 0) {
            w.phase = "flight"
          }
        } else if (w.phase === "flight") {
          w.shotT = Math.min(1, w.shotT + w.shotSpeed)
          const t = w.shotT
          const inv = 1 - t
          const ctrlX = (w.startX + w.targetX) / 2 + w.curveX
          const ctrlY = Math.min(w.startY, w.targetY) - w.arcLift
          w.ballX =
            inv * inv * w.startX + 2 * inv * t * ctrlX + t * t * w.targetX
          w.ballY =
            inv * inv * w.startY + 2 * inv * t * ctrlY + t * t * w.targetY
          // Scales up dramatically as ball flies toward the camera (keeper POV)
          w.ballScale = 0.34 + t * t * 1.15
          w.ballRot += 0.24 + Math.abs(w.curveX) * 0.003

          if (t >= 1) {
            const dist = Math.hypot(w.gloveX - w.targetX, w.gloveY - w.targetY)
            const cleanCatch = dist <= 28
            const parrySave = dist <= 46

            if (cleanCatch || parrySave) {
              const modeBonus = w.mode === "freekick" ? 1 : 0
              const pts = (cleanCatch ? 3 : 2) + modeBonus
              w.saves += 1
              w.streak += 1
              w.score += pts
              w.gloveFlash = 1
              setSaves(w.saves)
              setStreak(w.streak)
              setScore(w.score)
              setBest((prev) => {
                const next = Math.max(prev, w.score)
                if (next > prev) saveBest(next)
                return next
              })
              w.banner = {
                text: cleanCatch ? `CLEAN CATCH! +${pts}` : `PARRY SAVE! +${pts}`,
                color: cleanCatch ? "#10b981" : "#38bdf8",
                ttl: 40,
              }
            } else {
              w.streak = 0
              w.lives -= 1
              setStreak(0)
              setLives(w.lives)
              w.banner = {
                text:
                  w.shotType === "panenka"
                    ? "CHIPPED! GOAL"
                    : "GOAL CONCEDED!",
                color: "#ef4444",
                ttl: 42,
              }
              if (w.lives <= 0) {
                statusRef.current = "gameover"
                setStatus("gameover")
              }
            }

            w.phase = "cooldown"
            w.phaseTimer = 38
          }
        } else if (w.phase === "cooldown") {
          w.phaseTimer -= 1
          if (w.phaseTimer <= 0 && statusRef.current === "playing") {
            queueNextShot(w)
            w.phase = "windup"
            w.phaseTimer = Math.max(18, 34 - w.saves)
          }
        }
      }

      // --- DRAW GOALKEEPER POV ---
      // Night stadium sky looking outward
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 128)
      skyGrad.addColorStop(0, "#09090b")
      skyGrad.addColorStop(1, "#1e293b")
      ctx.fillStyle = skyGrad
      ctx.fillRect(0, 0, CANVAS_W, 128)

      // Distant stadium stands silhouette
      ctx.fillStyle = "#18181b"
      ctx.fillRect(0, 86, CANVAS_W, 42)
      ctx.fillStyle = "rgba(250,250,250,0.09)"
      for (let sx = 18; sx < CANVAS_W; sx += 26) {
        ctx.fillRect(sx, 96, 12, 4)
        ctx.fillRect(sx + 6, 108, 10, 4)
      }

      // Pitch stretching outward from goal line
      const pitchGrad = ctx.createLinearGradient(0, 128, 0, CANVAS_H)
      pitchGrad.addColorStop(0, "#166534")
      pitchGrad.addColorStop(1, "#15803d")
      ctx.fillStyle = pitchGrad
      ctx.fillRect(0, 128, CANVAS_W, CANVAS_H - 128)

      // Perspective pitch lines
      ctx.strokeStyle = "rgba(255,255,255,0.45)"
      ctx.lineWidth = 1.8
      ctx.beginPath()
      ctx.moveTo(0, 128)
      ctx.lineTo(CANVAS_W, 128)
      ctx.moveTo(118, 128)
      ctx.lineTo(24, CANVAS_H)
      ctx.moveTo(CANVAS_W - 118, 128)
      ctx.lineTo(CANVAS_W - 24, CANVAS_H)
      ctx.stroke()

      // Striker silhouette at penalty / free kick spot
      const runStep = w.phase === "windup" ? (36 - w.phaseTimer) * 0.2 : 8
      const stX = w.startX - 18 + runStep
      const stY = w.startY - 6
      ctx.fillStyle = "#e11d48"
      ctx.fillRect(stX - 6, stY - 14, 12, 16)
      ctx.fillStyle = "#fde68a"
      ctx.beginPath()
      ctx.arc(stX, stY - 20, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = "#18181b"
      ctx.fillRect(stX - 5, stY + 2, 10, 8)

      // Free Kick defensive wall (partially obstructing view, realistic GK POV!)
      if (w.mode === "freekick") {
        for (let i = 0; i < 3; i++) {
          const wx = w.wallX + i * 26
          const wy = 166
          ctx.fillStyle = "#2563eb"
          ctx.fillRect(wx - 9, wy - 22, 18, 30)
          ctx.fillStyle = "#18181b"
          ctx.fillRect(wx - 8, wy + 8, 16, 12)
          ctx.fillStyle = "#fde68a"
          ctx.beginPath()
          ctx.arc(wx, wy - 29, 7, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Subtle arrival telegraph ring once ball is halfway in flight
      if (isPlaying && w.phase === "flight" && w.shotT > 0.35) {
        const ringAlpha = Math.min(0.65, (w.shotT - 0.35) * 1.1)
        const ringRadius = Math.max(12, 34 * (1 - w.shotT * 0.55))
        ctx.strokeStyle = `rgba(251, 191, 36, ${ringAlpha})`
        ctx.lineWidth = 1.8
        ctx.setLineDash([4, 3])
        ctx.beginPath()
        ctx.arc(w.targetX, w.targetY, ringRadius, 0, Math.PI * 2)
        ctx.stroke()
        ctx.setLineDash([])
      }

      // Draw incoming football
      if (w.phase === "windup" || w.phase === "flight") {
        const r = 13 * w.ballScale
        ctx.save()
        ctx.translate(w.ballX, w.ballY)
        ctx.rotate(w.ballRot)
        ctx.fillStyle = "#fafafa"
        ctx.beginPath()
        ctx.arc(0, 0, r, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = "#18181b"
        ctx.lineWidth = 1.5
        ctx.stroke()
        ctx.fillStyle = "#18181b"
        ctx.beginPath()
        ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // Foreground Goal Frame (POV edges)
      ctx.strokeStyle = "rgba(250, 250, 250, 0.85)"
      ctx.lineWidth = 6
      ctx.beginPath()
      ctx.moveTo(FRAME_LEFT, CANVAS_H)
      ctx.lineTo(FRAME_LEFT, FRAME_TOP)
      ctx.lineTo(FRAME_RIGHT, FRAME_TOP)
      ctx.lineTo(FRAME_RIGHT, CANVAS_H)
      ctx.stroke()

      // Player Goalkeeper Gloves (paired left + right gloves centered at gloveX, gloveY)
      if (isPlaying) {
        ctx.save()
        ctx.translate(w.gloveX, w.gloveY)
        const glowColor =
          w.gloveFlash > 0
            ? `rgba(16, 185, 129, ${0.4 + w.gloveFlash * 0.5})`
            : "rgba(16, 185, 129, 0.25)"
        ctx.fillStyle = glowColor
        ctx.beginPath()
        ctx.arc(0, 0, 32, 0, Math.PI * 2)
        ctx.fill()

        // Left & right gloves
        ctx.fillStyle = "#10b981"
        ctx.strokeStyle = "#064e3b"
        ctx.lineWidth = 2
        // Left glove
        ctx.beginPath()
        ctx.roundRect(-24, -14, 20, 26, 6)
        ctx.fill()
        ctx.stroke()
        // Right glove
        ctx.beginPath()
        ctx.roundRect(4, -14, 20, 26, 6)
        ctx.fill()
        ctx.stroke()

        // Wrist cuffs
        ctx.fillStyle = "#fafafa"
        ctx.fillRect(-21, 9, 14, 5)
        ctx.fillRect(7, 9, 14, 5)
        ctx.restore()
      }

      // Shot type hint pill during flight
      if (isPlaying && w.phase === "flight") {
        ctx.font = "bold 10px monospace"
        ctx.textAlign = "right"
        ctx.fillStyle = "rgba(250,250,250,0.75)"
        ctx.fillText(
          `INCOMING: ${w.shotType.toUpperCase()}`,
          FRAME_RIGHT - 10,
          FRAME_TOP + 18
        )
      }

      // Result banner
      if (w.banner) {
        ctx.font = "bold 18px monospace"
        ctx.textAlign = "center"
        ctx.fillStyle = w.banner.color
        ctx.fillText(w.banner.text, CANVAS_W / 2, FRAME_TOP + 34)
      }

      rafId = window.requestAnimationFrame(step)
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  const updateGlovesFromPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * CANVAS_W
    const y = ((e.clientY - rect.top) / rect.height) * CANVAS_H
    worldRef.current.gloveX = Math.max(
      FRAME_LEFT + 22,
      Math.min(FRAME_RIGHT - 22, x)
    )
    worldRef.current.gloveY = Math.max(
      FRAME_TOP + 22,
      Math.min(FRAME_BOTTOM - 22, y)
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex rounded-md border bg-muted/40 p-0.5">
            <button
              type="button"
              onClick={() => handleModeSwitch("penalty")}
              className={
                mode === "penalty"
                  ? "rounded bg-background px-2 py-0.5 font-medium text-foreground shadow-xs"
                  : "px-2 py-0.5 text-muted-foreground hover:text-foreground"
              }
            >
              {locale === "en" ? "Penalty" : "Penalti"}
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch("freekick")}
              className={
                mode === "freekick"
                  ? "rounded bg-background px-2 py-0.5 font-medium text-foreground shadow-xs"
                  : "px-2 py-0.5 text-muted-foreground hover:text-foreground"
              }
            >
              {locale === "en" ? "Free Kick" : "Tendangan Bebas"}
            </button>
          </div>
          <Badge variant="secondary" className="font-mono tabular-nums">
            {locale === "en" ? "Score" : "Skor"}: {score}
          </Badge>
          <Badge
            variant="outline"
            className="border-brand-border bg-brand-soft font-mono text-brand tabular-nums"
          >
            {locale === "en" ? "Saves" : "Tepis"}: {saves}
          </Badge>
          {streak >= 2 && (
            <Badge variant="outline" className="font-mono text-brand tabular-nums">
              {streak}🔥
            </Badge>
          )}
          <Badge variant="outline" className="font-mono tabular-nums">
            {locale === "en" ? "Lives" : "Nyawa"}: {"🧤".repeat(Math.max(0, lives))}
          </Badge>
          <Badge variant="outline" className="font-mono tabular-nums">
            {locale === "en" ? "Best" : "Terbaik"}: {best}
          </Badge>
        </div>

        <Button variant="outline" size="xs" onClick={() => startGame()}>
          <RotateCcwIcon data-icon="inline-start" />
          {locale === "en" ? "Restart" : "Ulang"}
        </Button>
      </div>

      <div className="relative overflow-hidden rounded-lg border bg-background">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onPointerMove={updateGlovesFromPointer}
          onPointerDown={updateGlovesFromPointer}
          className="block h-auto w-full cursor-none touch-none"
        />

        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-background/80 p-4 text-center backdrop-blur-[2px]">
            <p className="text-sm font-semibold text-foreground">
              {status === "gameover"
                ? locale === "en"
                  ? `Full Time! ${saves} Saves · Score: ${score}`
                  : `Selesai! ${saves} Tangkapan · Skor: ${score}`
                : locale === "en"
                  ? "Goalkeeper POV: Move your gloves to catch incoming shots!"
                  : "POV Kiper: Gerakkan sarung tangan untuk menangkap bola!"}
            </p>
            <p className="max-w-xs text-xs text-muted-foreground">
              {locale === "en"
                ? "Clean Catch = +3 pts · Parry Save = +2 pts · Free Kick adds +1 bonus. Watch out for curved, dipping, and Panenka chips!"
                : "Tangkap bersih = +3 poin · Tepis = +2 poin · Tendangan bebas bonus +1. Waspadai bola lengkung, menukik, dan Panenka!"}
            </p>
            <Button size="sm" onClick={() => startGame()}>
              <PlayIcon data-icon="inline-start" />
              {status === "gameover"
                ? locale === "en"
                  ? "Play Again"
                  : "Main Lagi"
                : locale === "en"
                  ? "Defend Goal"
                  : "Jaga Gawang"}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
