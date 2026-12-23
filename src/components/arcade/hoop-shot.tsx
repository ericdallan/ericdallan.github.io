import * as React from "react"
import { PlayIcon, RotateCcwIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

type GameStatus = "idle" | "playing" | "gameover"

interface FloatingText {
  x: number
  y: number
  text: string
  color: string
  ttl: number
}

interface HoopWorld {
  ballX: number
  ballY: number
  ballVx: number
  ballVy: number
  ballRot: number
  ballInFlight: boolean
  hitRim: boolean
  scoredThisShot: boolean
  spawnX: number
  spawnY: number
  hoopX: number
  hoopY: number
  hoopDir: number
  netSway: number
  isDragging: boolean
  dragStartX: number
  dragStartY: number
  dragCurX: number
  dragCurY: number
  score: number
  streak: number
  made: number
  attempts: number
  timeLeft: number
  popups: FloatingText[]
}

const CANVAS_W = 520
const CANVAS_H = 300
const FLOOR_Y = 272
const BALL_R = 14
const GRAVITY = 0.42
const RIM_HALF_W = 24
const RIM_R = 4.5
const BACKBOARD_OFFSET_X = 28
const MAX_PULL = 135
const POWER_SCALE = 0.145
const ROUND_SECONDS = 45
const BEST_KEY = "ed_hoop_best"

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

function createInitialWorld(): HoopWorld {
  return {
    ballX: 118,
    ballY: 224,
    ballVx: 0,
    ballVy: 0,
    ballRot: 0,
    ballInFlight: false,
    hitRim: false,
    scoredThisShot: false,
    spawnX: 118,
    spawnY: 224,
    hoopX: 418,
    hoopY: 116,
    hoopDir: 1,
    netSway: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragCurX: 0,
    dragCurY: 0,
    score: 0,
    streak: 0,
    made: 0,
    attempts: 0,
    timeLeft: ROUND_SECONDS,
    popups: [],
  }
}

function computeLaunchVelocity(world: HoopWorld): { vx: number; vy: number } {
  const dx = world.dragStartX - world.dragCurX
  const dy = world.dragStartY - world.dragCurY
  const dist = Math.hypot(dx, dy)
  const clamped = Math.min(MAX_PULL, dist)
  if (dist < 4) return { vx: 0, vy: 0 }
  const ratio = clamped / dist
  return {
    vx: dx * ratio * POWER_SCALE,
    vy: dy * ratio * POWER_SCALE,
  }
}

export function HoopShot() {
  const { locale } = useLanguage()
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const worldRef = React.useRef<HoopWorld>(createInitialWorld())
  const statusRef = React.useRef<GameStatus>("idle")

  const [status, setStatus] = React.useState<GameStatus>("idle")
  const [score, setScore] = React.useState(0)
  const [streak, setStreak] = React.useState(0)
  const [timeLeft, setTimeLeft] = React.useState(ROUND_SECONDS)
  const [best, setBest] = React.useState<number>(readBest)
  const [accuracy, setAccuracy] = React.useState(0)

  const resetBall = React.useCallback((w: HoopWorld, randomizeSpot: boolean) => {
    const nextX = randomizeSpot ? 82 + Math.random() * 115 : 118
    const nextY = randomizeSpot ? 196 + Math.random() * 44 : 224
    w.spawnX = nextX
    w.spawnY = nextY
    w.ballX = nextX
    w.ballY = nextY
    w.ballVx = 0
    w.ballVy = 0
    w.ballInFlight = false
    w.hitRim = false
    w.scoredThisShot = false
  }, [])

  const startGame = React.useCallback(() => {
    const fresh = createInitialWorld()
    worldRef.current = fresh
    statusRef.current = "playing"
    setStatus("playing")
    setScore(0)
    setStreak(0)
    setTimeLeft(ROUND_SECONDS)
    setAccuracy(0)
  }, [])

  // Countdown timer while playing
  React.useEffect(() => {
    if (status !== "playing") return undefined
    const timer = window.setInterval(() => {
      const w = worldRef.current
      w.timeLeft = Math.max(0, w.timeLeft - 1)
      setTimeLeft(w.timeLeft)
      if (w.timeLeft <= 0) {
        statusRef.current = "gameover"
        setStatus("gameover")
        setBest((prev) => {
          const next = Math.max(prev, w.score)
          if (next > prev) saveBest(next)
          return next
        })
      }
    }, 1000)
    return () => window.clearInterval(timer)
  }, [status])

  // Main physics + render loop
  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext("2d")
    if (!ctx) return undefined

    let rafId = 0

    const collideCircle = (
      w: HoopWorld,
      cx: number,
      cy: number,
      cr: number
    ): boolean => {
      const dx = w.ballX - cx
      const dy = w.ballY - cy
      const dist = Math.hypot(dx, dy)
      const minDist = BALL_R + cr
      if (dist > 0 && dist < minDist) {
        const nx = dx / dist
        const ny = dy / dist
        w.ballX = cx + nx * minDist
        w.ballY = cy + ny * minDist
        const dot = w.ballVx * nx + w.ballVy * ny
        if (dot < 0) {
          w.ballVx = (w.ballVx - 1.72 * dot * nx) * 0.78
          w.ballVy = (w.ballVy - 1.72 * dot * ny) * 0.78
        }
        return true
      }
      return false
    }

    const step = () => {
      const w = worldRef.current
      const isPlaying = statusRef.current === "playing"

      // Sway hoop horizontally once player reaches 6+ pts
      if (isPlaying && w.score >= 6) {
        const swaySpeed = w.score >= 16 ? 1.15 : 0.7
        w.hoopX += w.hoopDir * swaySpeed
        if (w.hoopX > 442) {
          w.hoopX = 442
          w.hoopDir = -1
        } else if (w.hoopX < 368) {
          w.hoopX = 368
          w.hoopDir = 1
        }
      }

      if (w.netSway > 0) {
        w.netSway = Math.max(0, w.netSway - 0.06)
      }

      if (w.ballInFlight) {
        const prevY = w.ballY
        w.ballVy += GRAVITY
        w.ballX += w.ballVx
        w.ballY += w.ballVy
        w.ballRot += w.ballVx * 0.045

        // Backboard collision
        const boardX = w.hoopX + BACKBOARD_OFFSET_X
        const boardTop = w.hoopY - 46
        const boardBottom = w.hoopY + 12
        if (
          w.ballX + BALL_R > boardX &&
          w.ballX - BALL_R < boardX + 8 &&
          w.ballY + BALL_R > boardTop &&
          w.ballY - BALL_R < boardBottom &&
          w.ballVx > 0
        ) {
          w.ballX = boardX - BALL_R
          w.ballVx = -Math.abs(w.ballVx) * 0.72
          w.ballVy *= 0.88
        }

        // Left & right rim collisions
        const leftRimX = w.hoopX - RIM_HALF_W
        const rightRimX = w.hoopX + RIM_HALF_W
        if (collideCircle(w, leftRimX, w.hoopY, RIM_R)) w.hitRim = true
        if (collideCircle(w, rightRimX, w.hoopY, RIM_R)) w.hitRim = true

        // Score detection: ball center passes downward through rim plane
        if (
          !w.scoredThisShot &&
          w.ballVy > 0 &&
          prevY <= w.hoopY &&
          w.ballY >= w.hoopY &&
          w.ballX > leftRimX + 4 &&
          w.ballX < rightRimX - 4
        ) {
          w.scoredThisShot = true
          w.netSway = 1
          w.made += 1
          w.streak += 1
          const isSwish = !w.hitRim
          const basePts = isSwish ? 3 : 2
          const streakBonus = w.streak >= 3 ? 1 : 0
          const pts = basePts + streakBonus
          w.score += pts
          setScore(w.score)
          setStreak(w.streak)
          setAccuracy(Math.round((w.made / Math.max(1, w.attempts)) * 100))
          w.popups.push({
            x: w.hoopX,
            y: w.hoopY - 22,
            text: isSwish ? `SWISH +${pts}` : `+${pts}`,
            color: isSwish ? "#10b981" : "#f59e0b",
            ttl: 44,
          })
          setBest((prev) => {
            const next = Math.max(prev, w.score)
            if (next > prev) saveBest(next)
            return next
          })
        }

        // Floor bounce / reset shot
        if (w.ballY + BALL_R >= FLOOR_Y) {
          w.ballY = FLOOR_Y - BALL_R
          w.ballVy = -Math.abs(w.ballVy) * 0.55
          w.ballVx *= 0.82
          if (Math.abs(w.ballVy) < 1.6) {
            if (!w.scoredThisShot) {
              w.streak = 0
              setStreak(0)
              setAccuracy(Math.round((w.made / Math.max(1, w.attempts)) * 100))
            }
            resetBall(w, w.scoredThisShot)
          }
        }

        // Out of bounds reset
        if (w.ballX > CANVAS_W + 40 || w.ballX < -40 || w.ballY > CANVAS_H + 50) {
          if (!w.scoredThisShot) {
            w.streak = 0
            setStreak(0)
            setAccuracy(Math.round((w.made / Math.max(1, w.attempts)) * 100))
          }
          resetBall(w, w.scoredThisShot)
        }
      }

      // Update floating popups
      w.popups = w.popups
        .map((p) => ({ ...p, y: p.y - 0.7, ttl: p.ttl - 1 }))
        .filter((p) => p.ttl > 0)

      // --- DRAW ---
      // Court sky / arena backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_H)
      bgGrad.addColorStop(0, "#0f172a")
      bgGrad.addColorStop(0.75, "#18181b")
      bgGrad.addColorStop(1, "#27272a")
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H)

      // Subtle arena grid lines
      ctx.strokeStyle = "rgba(255,255,255,0.04)"
      ctx.lineWidth = 1
      for (let gx = 40; gx < CANVAS_W; gx += 40) {
        ctx.beginPath()
        ctx.moveTo(gx, 0)
        ctx.lineTo(gx, FLOOR_Y)
        ctx.stroke()
      }

      // Hardwood floor
      ctx.fillStyle = "#3f2e21"
      ctx.fillRect(0, FLOOR_Y, CANVAS_W, CANVAS_H - FLOOR_Y)
      ctx.strokeStyle = "#10b981"
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(0, FLOOR_Y)
      ctx.lineTo(CANVAS_W, FLOOR_Y)
      ctx.stroke()

      // Hoop pole & backboard
      const boardX = w.hoopX + BACKBOARD_OFFSET_X
      ctx.strokeStyle = "#52525b"
      ctx.lineWidth = 6
      ctx.beginPath()
      ctx.moveTo(boardX + 12, w.hoopY - 12)
      ctx.lineTo(boardX + 12, FLOOR_Y)
      ctx.stroke()

      ctx.fillStyle = "#e4e4e7"
      ctx.fillRect(boardX, w.hoopY - 46, 8, 58)
      ctx.strokeStyle = "#ef4444"
      ctx.lineWidth = 1.5
      ctx.strokeRect(boardX - 1, w.hoopY - 22, 3, 20)

      // Back rim bar
      ctx.strokeStyle = "#ea580c"
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(w.hoopX - RIM_HALF_W, w.hoopY)
      ctx.lineTo(w.hoopX + RIM_HALF_W, w.hoopY)
      ctx.stroke()

      // Trajectory preview while dragging
      if (w.isDragging && !w.ballInFlight && isPlaying) {
        const { vx, vy } = computeLaunchVelocity(w)
        ctx.fillStyle = "rgba(16, 185, 129, 0.8)"
        for (let t = 2; t <= 26; t += 2) {
          const px = w.ballX + vx * t
          const py = w.ballY + vy * t + 0.5 * GRAVITY * t * t
          if (py > FLOOR_Y) break
          const alpha = Math.max(0.15, 1 - t / 28)
          ctx.fillStyle = `rgba(16, 185, 129, ${alpha})`
          ctx.beginPath()
          ctx.arc(px, py, Math.max(2, 4 - t * 0.08), 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Draw basketball
      ctx.save()
      ctx.translate(w.ballX, w.ballY)
      ctx.rotate(w.ballRot)
      const ballGrad = ctx.createRadialGradient(-4, -4, 2, 0, 0, BALL_R)
      ballGrad.addColorStop(0, "#fb923c")
      ballGrad.addColorStop(1, "#c2410c")
      ctx.fillStyle = ballGrad
      ctx.beginPath()
      ctx.arc(0, 0, BALL_R, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = "#431407"
      ctx.lineWidth = 1.4
      ctx.stroke()
      // Seams
      ctx.beginPath()
      ctx.moveTo(-BALL_R, 0)
      ctx.lineTo(BALL_R, 0)
      ctx.moveTo(0, -BALL_R)
      ctx.lineTo(0, BALL_R)
      ctx.stroke()
      ctx.restore()

      // Net drawn OVER ball so swishes look authentic
      const swayPx = Math.sin(w.netSway * Math.PI * 2) * 5 * w.netSway
      const netBottomY = w.hoopY + 34
      ctx.strokeStyle = "rgba(250,250,250,0.8)"
      ctx.lineWidth = 1.2
      for (let i = 0; i <= 4; i++) {
        const topX = w.hoopX - RIM_HALF_W + (i * (RIM_HALF_W * 2)) / 4
        const botX =
          w.hoopX - (RIM_HALF_W - 8) + (i * ((RIM_HALF_W - 8) * 2)) / 4 + swayPx
        ctx.beginPath()
        ctx.moveTo(topX, w.hoopY + 2)
        ctx.lineTo(botX, netBottomY)
        ctx.stroke()
      }
      ctx.beginPath()
      ctx.moveTo(w.hoopX - RIM_HALF_W + 4, w.hoopY + 14)
      ctx.lineTo(w.hoopX + RIM_HALF_W - 4 + swayPx * 0.5, w.hoopY + 14)
      ctx.moveTo(w.hoopX - RIM_HALF_W + 7, w.hoopY + 25)
      ctx.lineTo(w.hoopX + RIM_HALF_W - 7 + swayPx * 0.8, w.hoopY + 25)
      ctx.stroke()

      // Rim circles
      ctx.fillStyle = "#f97316"
      ctx.beginPath()
      ctx.arc(w.hoopX - RIM_HALF_W, w.hoopY, RIM_R, 0, Math.PI * 2)
      ctx.arc(w.hoopX + RIM_HALF_W, w.hoopY, RIM_R, 0, Math.PI * 2)
      ctx.fill()

      // Floating score popups
      ctx.font = "bold 13px monospace"
      ctx.textAlign = "center"
      for (const p of w.popups) {
        ctx.globalAlpha = Math.min(1, p.ttl / 20)
        ctx.fillStyle = p.color
        ctx.fillText(p.text, p.x, p.y)
      }
      ctx.globalAlpha = 1

      rafId = window.requestAnimationFrame(step)
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [resetBall])

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_H,
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (statusRef.current !== "playing") return
    const w = worldRef.current
    if (w.ballInFlight) return
    const pt = getCanvasPoint(e)
    w.isDragging = true
    w.dragStartX = pt.x
    w.dragStartY = pt.y
    w.dragCurX = pt.x
    w.dragCurY = pt.y
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const w = worldRef.current
    if (!w.isDragging) return
    const pt = getCanvasPoint(e)
    w.dragCurX = pt.x
    w.dragCurY = pt.y
  }

  const handlePointerUp = () => {
    const w = worldRef.current
    if (!w.isDragging) return
    w.isDragging = false
    const { vx, vy } = computeLaunchVelocity(w)
    if (Math.hypot(vx, vy) < 2.2) return
    w.ballVx = vx
    w.ballVy = vy
    w.ballInFlight = true
    w.attempts += 1
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="secondary" className="font-mono tabular-nums">
            {locale === "en" ? "Score" : "Skor"}: {score}
          </Badge>
          <Badge
            variant="outline"
            className="border-brand-border bg-brand-soft font-mono text-brand tabular-nums"
          >
            {locale === "en" ? "Streak" : "Beruntun"}: {streak}
          </Badge>
          <Badge variant="outline" className="font-mono tabular-nums">
            {timeLeft}s
          </Badge>
          <Badge variant="outline" className="font-mono tabular-nums">
            {locale === "en" ? "Best" : "Terbaik"}: {best}
          </Badge>
        </div>

        <Button variant="outline" size="xs" onClick={startGame}>
          <RotateCcwIcon data-icon="inline-start" />
          {locale === "en" ? "Restart" : "Ulang"}
        </Button>
      </div>

      <div className="relative overflow-hidden rounded-lg border bg-background">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="block h-auto w-full cursor-grab touch-none active:cursor-grabbing"
        />

        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-background/80 p-4 text-center backdrop-blur-[2px]">
            <p className="text-sm font-semibold text-foreground">
              {status === "gameover"
                ? locale === "en"
                  ? `Time's up! Final Score: ${score} (${accuracy}% accuracy)`
                  : `Waktu habis! Skor Akhir: ${score} (akurasi ${accuracy}%)`
                : locale === "en"
                  ? "Pull back & release to shoot!"
                  : "Tarik ke belakang & lepas untuk melempar!"}
            </p>
            <p className="max-w-xs text-xs text-muted-foreground">
              {locale === "en"
                ? "Clean swish = +3 pts · Normal = +2 pts · 3+ streak adds +1 bonus. Hoop starts moving at 6+ pts."
                : "Swish bersih = +3 poin · Masuk biasa = +2 poin · Streak 3+ bonus +1. Ring mulai bergerak di skor 6+."}
            </p>
            <Button size="sm" onClick={startGame}>
              <PlayIcon data-icon="inline-start" />
              {status === "gameover"
                ? locale === "en"
                  ? "Play Again"
                  : "Main Lagi"
                : locale === "en"
                  ? "Start Shootout"
                  : "Mulai Lempar"}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
