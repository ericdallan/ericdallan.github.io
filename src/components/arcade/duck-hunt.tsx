import * as React from "react"
import { PlayIcon, RotateCcwIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

type GameStatus = "idle" | "playing" | "gameover"

interface DuckEntity {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  wingPhase: number
  isGolden: boolean
  state: "flying" | "hit" | "escaped"
  hitTimer: number
  lifeFrames: number
}

interface BurstParticle {
  x: number
  y: number
  vx: number
  vy: number
  color: string
  ttl: number
}

interface FloatingScore {
  x: number
  y: number
  text: string
  color: string
  ttl: number
}

interface DuckWorld {
  ducks: DuckEntity[]
  particles: BurstParticle[]
  popups: FloatingScore[]
  nextDuckId: number
  spawnCooldown: number
  score: number
  hits: number
  wave: number
  lives: number
  ammo: number
  reloadingUntil: number
  crosshairX: number
  crosshairY: number
  flashAlpha: number
}

const CANVAS_W = 520
const CANVAS_H = 300
const GRASS_Y = 236
const MAX_AMMO = 3
const MAX_LIVES = 3
const BEST_KEY = "ed_duck_best"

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

function createInitialWorld(): DuckWorld {
  return {
    ducks: [],
    particles: [],
    popups: [],
    nextDuckId: 1,
    spawnCooldown: 18,
    score: 0,
    hits: 0,
    wave: 1,
    lives: MAX_LIVES,
    ammo: MAX_AMMO,
    reloadingUntil: 0,
    crosshairX: CANVAS_W / 2,
    crosshairY: CANVAS_H / 2 - 20,
    flashAlpha: 0,
  }
}

function spawnDuck(w: DuckWorld): void {
  const fromLeft = Math.random() < 0.5
  const isGolden = Math.random() < 0.18
  const baseSpeed = 2.0 + Math.min(2.6, (w.wave - 1) * 0.35) + (isGolden ? 0.75 : 0)
  const dir = fromLeft ? 1 : -1
  w.ducks.push({
    id: w.nextDuckId++,
    x: fromLeft ? 24 : CANVAS_W - 24,
    y: 120 + Math.random() * 92,
    vx: dir * (baseSpeed + Math.random() * 0.8),
    vy: -(0.9 + Math.random() * 1.1),
    wingPhase: Math.random() * Math.PI * 2,
    isGolden,
    state: "flying",
    hitTimer: 0,
    lifeFrames: 330 - Math.min(110, (w.wave - 1) * 14),
  })
}

export function DuckHunt() {
  const { locale } = useLanguage()
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const worldRef = React.useRef<DuckWorld>(createInitialWorld())
  const statusRef = React.useRef<GameStatus>("idle")

  const [status, setStatus] = React.useState<GameStatus>("idle")
  const [score, setScore] = React.useState(0)
  const [wave, setWave] = React.useState(1)
  const [lives, setLives] = React.useState(MAX_LIVES)
  const [ammo, setAmmo] = React.useState(MAX_AMMO)
  const [best, setBest] = React.useState<number>(readBest)

  const startGame = React.useCallback(() => {
    const fresh = createInitialWorld()
    worldRef.current = fresh
    statusRef.current = "playing"
    setStatus("playing")
    setScore(0)
    setWave(1)
    setLives(MAX_LIVES)
    setAmmo(MAX_AMMO)
  }, [])

  const triggerReload = React.useCallback(() => {
    const w = worldRef.current
    if (statusRef.current !== "playing" || w.ammo === MAX_AMMO) return
    w.reloadingUntil = performance.now() + 380
  }, [])

  // Keyboard shortcut: R to reload
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "r") {
        triggerReload()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [triggerReload])

  // Main game loop
  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext("2d")
    if (!ctx) return undefined

    let rafId = 0

    const drawDuck = (d: DuckEntity) => {
      ctx.save()
      ctx.translate(d.x, d.y)
      if (d.vx < 0 && d.state === "flying") {
        ctx.scale(-1, 1)
      }
      if (d.state === "hit") {
        ctx.rotate(d.hitTimer * 0.25)
      }

      const bodyColor = d.isGolden ? "#f59e0b" : "#78350f"
      const headColor = d.isGolden ? "#fde047" : "#059669"
      const wingColor = d.isGolden ? "#fef08a" : "#d6d3d1"

      // Body
      ctx.fillStyle = bodyColor
      ctx.beginPath()
      ctx.ellipse(0, 2, 16, 9, 0, 0, Math.PI * 2)
      ctx.fill()

      // Wing flap
      const wingLift = d.state === "flying" ? Math.sin(d.wingPhase) * 9 : -4
      ctx.fillStyle = wingColor
      ctx.beginPath()
      ctx.moveTo(-6, 0)
      ctx.lineTo(4, -4 - wingLift)
      ctx.lineTo(8, 2)
      ctx.closePath()
      ctx.fill()

      // Neck ring
      ctx.fillStyle = "#fafafa"
      ctx.fillRect(9, -4, 3, 7)

      // Head
      ctx.fillStyle = headColor
      ctx.beginPath()
      ctx.arc(14, -5, 7, 0, Math.PI * 2)
      ctx.fill()

      // Beak
      ctx.fillStyle = "#fb923c"
      ctx.beginPath()
      ctx.moveTo(20, -6)
      ctx.lineTo(27, -3)
      ctx.lineTo(20, -1)
      ctx.closePath()
      ctx.fill()

      // Eye
      ctx.fillStyle = "#09090b"
      ctx.beginPath()
      ctx.arc(16, -7, 1.5, 0, Math.PI * 2)
      ctx.fill()

      ctx.restore()
    }

    const step = () => {
      const w = worldRef.current
      const now = performance.now()

      if (w.reloadingUntil > 0 && now >= w.reloadingUntil) {
        w.reloadingUntil = 0
        w.ammo = MAX_AMMO
        setAmmo(MAX_AMMO)
      }

      if (w.flashAlpha > 0) {
        w.flashAlpha = Math.max(0, w.flashAlpha - 0.08)
      }

      if (statusRef.current === "playing") {
        // Spawn ducks (1-2 on screen depending on wave)
        const activeDucks = w.ducks.filter((d) => d.state === "flying").length
        const maxConcurrent = w.wave >= 3 ? 2 : 1
        if (activeDucks < maxConcurrent) {
          w.spawnCooldown -= 1
          if (w.spawnCooldown <= 0) {
            spawnDuck(w)
            w.spawnCooldown = Math.max(30, 62 - w.wave * 5)
          }
        }

        // Update ducks
        for (const d of w.ducks) {
          if (d.state === "flying") {
            d.wingPhase += 0.34
            d.x += d.vx
            d.y += d.vy
            d.lifeFrames -= 1

            // Gentle vertical swoops
            if (Math.random() < 0.025) {
              d.vy = (Math.random() - 0.5) * 2.4
            }

            // Bounce off edges while still in flight
            if (d.lifeFrames > 0) {
              if (d.x < 24 || d.x > CANVAS_W - 24) {
                d.vx = -d.vx
                d.x = Math.max(24, Math.min(CANVAS_W - 24, d.x))
              }
              if (d.y < 28 || d.y > GRASS_Y - 30) {
                d.vy = -d.vy
                d.y = Math.max(28, Math.min(GRASS_Y - 30, d.y))
              }
            } else {
              // Fly away upward
              d.vy = -3.4
              if (d.y < -26) {
                d.state = "escaped"
                w.lives -= 1
                setLives(w.lives)
                w.popups.push({
                  x: Math.max(50, Math.min(CANVAS_W - 50, d.x)),
                  y: 36,
                  text: "FLY AWAY!",
                  color: "#ef4444",
                  ttl: 40,
                })
                if (w.lives <= 0) {
                  statusRef.current = "gameover"
                  setStatus("gameover")
                  setBest((prev) => {
                    const next = Math.max(prev, w.score)
                    if (next > prev) saveBest(next)
                    return next
                  })
                }
              }
            }
          } else if (d.state === "hit") {
            d.hitTimer += 1
            if (d.hitTimer > 10) {
              d.y += 4.6
            }
          }
        }

        w.ducks = w.ducks.filter(
          (d) =>
            d.state !== "escaped" && !(d.state === "hit" && d.y > GRASS_Y + 24)
        )
      }

      // Particles & popups
      w.particles = w.particles
        .map((p) => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.14,
          ttl: p.ttl - 1,
        }))
        .filter((p) => p.ttl > 0)

      w.popups = w.popups
        .map((p) => ({ ...p, y: p.y - 0.65, ttl: p.ttl - 1 }))
        .filter((p) => p.ttl > 0)

      // --- DRAW SCENE ---
      const skyGrad = ctx.createLinearGradient(0, 0, 0, GRASS_Y)
      skyGrad.addColorStop(0, "#1e3a8a")
      skyGrad.addColorStop(0.65, "#0284c7")
      skyGrad.addColorStop(1, "#38bdf8")
      ctx.fillStyle = skyGrad
      ctx.fillRect(0, 0, CANVAS_W, GRASS_Y)

      // Clouds
      ctx.fillStyle = "rgba(255,255,255,0.22)"
      ctx.beginPath()
      ctx.arc(96, 56, 20, 0, Math.PI * 2)
      ctx.arc(118, 52, 24, 0, Math.PI * 2)
      ctx.arc(142, 58, 18, 0, Math.PI * 2)
      ctx.arc(365, 44, 18, 0, Math.PI * 2)
      ctx.arc(388, 40, 22, 0, Math.PI * 2)
      ctx.arc(410, 46, 16, 0, Math.PI * 2)
      ctx.fill()

      // Distant hills
      ctx.fillStyle = "#065f46"
      ctx.beginPath()
      ctx.moveTo(0, GRASS_Y)
      ctx.quadraticCurveTo(130, 178, 270, GRASS_Y)
      ctx.quadraticCurveTo(400, 188, CANVAS_W, GRASS_Y)
      ctx.fill()

      // Draw ducks behind foreground grass
      for (const d of w.ducks) {
        drawDuck(d)
      }

      // Feather burst particles
      for (const p of w.particles) {
        ctx.fillStyle = p.color
        ctx.fillRect(p.x - 2, p.y - 2, 4, 4)
      }

      // Foreground grass & bushes
      ctx.fillStyle = "#15803d"
      ctx.fillRect(0, GRASS_Y, CANVAS_W, CANVAS_H - GRASS_Y)
      ctx.fillStyle = "#166534"
      for (let bx = 24; bx < CANVAS_W; bx += 68) {
        ctx.beginPath()
        ctx.arc(bx, GRASS_Y + 4, 24, Math.PI, 0)
        ctx.fill()
      }

      // Muzzle flash overlay
      if (w.flashAlpha > 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${w.flashAlpha})`
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H)
      }

      // Floating score popups
      ctx.font = "bold 13px monospace"
      ctx.textAlign = "center"
      for (const p of w.popups) {
        ctx.globalAlpha = Math.min(1, p.ttl / 18)
        ctx.fillStyle = p.color
        ctx.fillText(p.text, p.x, p.y)
      }
      ctx.globalAlpha = 1

      // Crosshair reticle while playing
      if (statusRef.current === "playing") {
        const cx = w.crosshairX
        const cy = w.crosshairY
        ctx.strokeStyle = "#ef4444"
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.arc(cx, cy, 12, 0, Math.PI * 2)
        ctx.moveTo(cx - 17, cy)
        ctx.lineTo(cx - 6, cy)
        ctx.moveTo(cx + 6, cy)
        ctx.lineTo(cx + 17, cy)
        ctx.moveTo(cx, cy - 17)
        ctx.lineTo(cx, cy - 6)
        ctx.moveTo(cx, cy + 6)
        ctx.lineTo(cx, cy + 17)
        ctx.stroke()
      }

      rafId = window.requestAnimationFrame(step)
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_H,
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = getCanvasPoint(e)
    worldRef.current.crosshairX = pt.x
    worldRef.current.crosshairY = pt.y
  }

  const handleShoot = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (statusRef.current !== "playing") return
    const w = worldRef.current
    const pt = getCanvasPoint(e)
    w.crosshairX = pt.x
    w.crosshairY = pt.y

    if (w.reloadingUntil > 0 || w.ammo <= 0) {
      triggerReload()
      return
    }

    w.ammo -= 1
    setAmmo(w.ammo)
    w.flashAlpha = 0.28

    const hitDuck = w.ducks.find(
      (d) => d.state === "flying" && Math.hypot(pt.x - d.x, pt.y - d.y) <= 28
    )

    if (hitDuck) {
      w.ducks = w.ducks.map((d) =>
        d.id === hitDuck.id ? { ...d, state: "hit", hitTimer: 0 } : d
      )
      const pts = hitDuck.isGolden ? 250 : 100
      w.score += pts
      w.hits += 1
      const nextWave = Math.floor(w.hits / 5) + 1
      if (nextWave > w.wave) {
        w.wave = nextWave
        setWave(nextWave)
      }
      setScore(w.score)
      setBest((prev) => {
        const next = Math.max(prev, w.score)
        if (next > prev) saveBest(next)
        return next
      })
      w.popups.push({
        x: hitDuck.x,
        y: hitDuck.y - 16,
        text: hitDuck.isGolden ? `GOLDEN +${pts}` : `+${pts}`,
        color: hitDuck.isGolden ? "#fde047" : "#4ade80",
        ttl: 40,
      })
      for (let i = 0; i < 10; i++) {
        const ang = (Math.PI * 2 * i) / 10
        w.particles.push({
          x: hitDuck.x,
          y: hitDuck.y,
          vx: Math.cos(ang) * (1.5 + Math.random() * 2.2),
          vy: Math.sin(ang) * (1.5 + Math.random() * 2.2) - 1,
          color: hitDuck.isGolden ? "#fde047" : "#fafafa",
          ttl: 24,
        })
      }
    } else {
      w.popups.push({
        x: pt.x,
        y: pt.y - 10,
        text: "MISS",
        color: "#f87171",
        ttl: 22,
      })
    }

    // Auto-reload cleanly when magazine empties
    if (w.ammo === 0) {
      w.reloadingUntil = performance.now() + 420
    }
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
            {locale === "en" ? "Wave" : "Ronde"} {wave}
          </Badge>
          <Badge variant="outline" className="font-mono tabular-nums">
            {locale === "en" ? "Ammo" : "Peluru"}: {"●".repeat(ammo)}
            {"○".repeat(MAX_AMMO - ammo)}
          </Badge>
          <Badge variant="outline" className="font-mono tabular-nums">
            {locale === "en" ? "Lives" : "Nyawa"}: {"♥".repeat(Math.max(0, lives))}
          </Badge>
          <Badge variant="outline" className="font-mono tabular-nums">
            {locale === "en" ? "Best" : "Terbaik"}: {best}
          </Badge>
        </div>

        <div className="flex items-center gap-1.5">
          {status === "playing" && ammo < MAX_AMMO && (
            <Button variant="outline" size="xs" onClick={triggerReload}>
              {locale === "en" ? "Reload (R)" : "Isi Ulang (R)"}
            </Button>
          )}
          <Button variant="outline" size="xs" onClick={startGame}>
            <RotateCcwIcon data-icon="inline-start" />
            {locale === "en" ? "Restart" : "Ulang"}
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg border bg-background">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onPointerMove={handlePointerMove}
          onPointerDown={handleShoot}
          className="block h-auto w-full cursor-crosshair touch-none"
        />

        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-background/80 p-4 text-center backdrop-blur-[2px]">
            <p className="text-sm font-semibold text-foreground">
              {status === "gameover"
                ? locale === "en"
                  ? `Game Over! Score: ${score} (Wave ${wave})`
                  : `Selesai! Skor: ${score} (Ronde ${wave})`
                : locale === "en"
                  ? "Click or tap flying ducks before they escape!"
                  : "Klik atau tap bebek terbang sebelum kabur!"}
            </p>
            <p className="max-w-xs text-xs text-muted-foreground">
              {locale === "en"
                ? "Normal duck = +100 pts · Golden duck = +250 pts · 3 shells per reload (press R or auto-reloads)."
                : "Bebek biasa = +100 poin · Bebek emas = +250 poin · 3 peluru per isi ulang (tekan R atau otomatis)."}
            </p>
            <Button size="sm" onClick={startGame}>
              <PlayIcon data-icon="inline-start" />
              {status === "gameover"
                ? locale === "en"
                  ? "Play Again"
                  : "Main Lagi"
                : locale === "en"
                  ? "Start Hunt"
                  : "Mulai Berburu"}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
