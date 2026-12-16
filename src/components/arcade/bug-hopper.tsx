import * as React from "react"
import { ArrowUpIcon, PlayIcon, RotateCcwIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

type RunnerStatus = "idle" | "playing" | "gameover"

interface Platform {
  x: number
  y: number
  w: number
  h: number
  kind: "pipe" | "brick" | "question"
  used?: boolean
}

interface BugEnemy {
  x: number
  y: number
  w: number
  h: number
  vx: number
  squashed?: boolean
}

interface CoinItem {
  x: number
  y: number
  r: number
  collected?: boolean
}

interface FloatingPopup {
  x: number
  y: number
  text: string
  ttl: number
}

interface WorldState {
  playerX: number
  playerY: number
  playerVy: number
  jumpsLeft: number
  onGround: boolean
  speed: number
  distance: number
  bonus: number
  spawnCooldown: number
  platforms: Platform[]
  enemies: BugEnemy[]
  coins: CoinItem[]
  popups: FloatingPopup[]
}

const CANVAS_W = 460
const CANVAS_H = 220
const GROUND_Y = 186
const PLAYER_W = 20
const PLAYER_H = 24
const GRAVITY = 1520
const JUMP_VY = -520
const STOMP_BOUNCE_VY = -370
const BEST_HOPPER_KEY = "ed_hopper_best"

function readBestHopper(): number {
  try {
    const raw = window.localStorage.getItem(BEST_HOPPER_KEY)
    const parsed = raw ? Number.parseInt(raw, 10) : 0
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  } catch {
    return 0
  }
}

function createInitialWorld(): WorldState {
  return {
    playerX: 68,
    playerY: GROUND_Y - PLAYER_H,
    playerVy: 0,
    jumpsLeft: 2,
    onGround: true,
    speed: 195,
    distance: 0,
    bonus: 0,
    spawnCooldown: 0.7,
    platforms: [
      { x: 240, y: 132, w: 68, h: 14, kind: "question", used: false },
      { x: 370, y: GROUND_Y - 34, w: 30, h: 34, kind: "pipe" },
    ],
    enemies: [{ x: 315, y: GROUND_Y - 18, w: 20, h: 18, vx: -42 }],
    coins: [
      { x: 256, y: 112, r: 6 },
      { x: 274, y: 112, r: 6 },
      { x: 292, y: 112, r: 6 },
    ],
    popups: [],
  }
}

function spawnNextChunk(world: WorldState) {
  const roll = Math.random()
  const baseX = CANVAS_W + 30

  if (roll < 0.34) {
    // Classic pipe + floating coins overhead
    const pipeH = 28 + Math.floor(Math.random() * 18)
    world.platforms.push({
      x: baseX,
      y: GROUND_Y - pipeH,
      w: 30,
      h: pipeH,
      kind: "pipe",
    })
    world.coins.push(
      { x: baseX + 4, y: GROUND_Y - pipeH - 36, r: 6 },
      { x: baseX + 24, y: GROUND_Y - pipeH - 36, r: 6 }
    )
    world.spawnCooldown = 1.05
    return
  }

  if (roll < 0.68) {
    // Floating brick / ? block + patrolling bug underneath
    const platY = Math.random() < 0.5 ? 128 : 112
    const platW = 72
    const isQuestion = Math.random() < 0.55
    world.platforms.push({
      x: baseX,
      y: platY,
      w: platW,
      h: 14,
      kind: isQuestion ? "question" : "brick",
      used: false,
    })
    world.coins.push(
      { x: baseX + 18, y: platY - 20, r: 6 },
      { x: baseX + 36, y: platY - 20, r: 6 },
      { x: baseX + 54, y: platY - 20, r: 6 }
    )
    world.enemies.push({
      x: baseX + 46,
      y: GROUND_Y - 18,
      w: 20,
      h: 18,
      vx: -38 - Math.random() * 24,
    })
    world.spawnCooldown = 1.15
    return
  }

  // Two-step Mario staircase + stomp-able bug
  world.platforms.push(
    { x: baseX, y: 142, w: 48, h: 14, kind: "brick" },
    { x: baseX + 76, y: 108, w: 56, h: 14, kind: "question", used: false }
  )
  world.enemies.push({
    x: baseX + 110,
    y: GROUND_Y - 18,
    w: 20,
    h: 18,
    vx: -46,
  })
  world.coins.push({ x: baseX + 104, y: 86, r: 6 })
  world.spawnCooldown = 1.35
}

function readThemePalette() {
  const styles = window.getComputedStyle(document.documentElement)
  const getVar = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback

  return {
    bg: getVar("--background", "#09090b"),
    card: getVar("--card", "#18181b"),
    border: getVar("--border", "#27272a"),
    fg: getVar("--foreground", "#fafafa"),
    muted: getVar("--muted-foreground", "#a1a1aa"),
    brand: getVar("--accent-emerald", "#10b981"),
    brandSoft: getVar("--accent-emerald-soft", "#064e3b"),
    destructive: getVar("--destructive", "#ef4444"),
  }
}

export function BugHopper() {
  const { locale } = useLanguage()
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const worldRef = React.useRef<WorldState>(createInitialWorld())
  const statusRef = React.useRef<RunnerStatus>("idle")
  const bestRef = React.useRef<number>(readBestHopper())

  const [status, setStatus] = React.useState<RunnerStatus>("idle")
  const [score, setScore] = React.useState(0)
  const [best, setBest] = React.useState<number>(readBestHopper)

  const syncBest = React.useCallback((nextScore: number) => {
    if (nextScore > bestRef.current) {
      bestRef.current = nextScore
      setBest(nextScore)
      try {
        window.localStorage.setItem(BEST_HOPPER_KEY, String(nextScore))
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [])

  const startGame = React.useCallback(() => {
    worldRef.current = createInitialWorld()
    statusRef.current = "playing"
    setStatus("playing")
    setScore(0)
  }, [])

  const triggerJump = React.useCallback(() => {
    if (statusRef.current !== "playing") {
      startGame()
      return
    }
    const world = worldRef.current
    if (world.jumpsLeft > 0) {
      world.playerVy = world.jumpsLeft === 2 ? JUMP_VY : JUMP_VY * 0.88
      world.jumpsLeft -= 1
      world.onGround = false
    }
  }, [startGame])

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === " " ||
        event.key === "ArrowUp" ||
        event.key === "w" ||
        event.key === "W"
      ) {
        event.preventDefault()
        event.stopPropagation()
        if (!event.repeat) {
          triggerJump()
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown, { capture: true })
    return () =>
      window.removeEventListener("keydown", handleKeyDown, { capture: true })
  }, [triggerJump])

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return undefined
    }
    const ctx = canvas.getContext("2d")
    if (!ctx) {
      return undefined
    }

    let rafId = 0
    let lastTime = performance.now()
    let lastReportedScore = -1

    const stepPhysics = (dt: number) => {
      const world = worldRef.current
      world.speed = Math.min(310, world.speed + dt * 5.5)
      world.distance += world.speed * dt * 0.08
      world.spawnCooldown -= dt

      if (world.spawnCooldown <= 0) {
        spawnNextChunk(world)
      }

      const prevY = world.playerY
      world.playerVy += GRAVITY * dt
      world.playerY += world.playerVy * dt
      world.onGround = false

      // Ground collision
      if (world.playerY + PLAYER_H >= GROUND_Y) {
        world.playerY = GROUND_Y - PLAYER_H
        world.playerVy = 0
        world.onGround = true
        world.jumpsLeft = 2
      }

      // Move & collide platforms
      for (const plat of world.platforms) {
        plat.x -= world.speed * dt

        const overlapX =
          world.playerX + PLAYER_W - 3 > plat.x &&
          world.playerX + 3 < plat.x + plat.w

        if (!overlapX) {
          continue
        }

        // Landing on top of platform / pipe
        if (
          world.playerVy >= 0 &&
          prevY + PLAYER_H <= plat.y + 6 &&
          world.playerY + PLAYER_H >= plat.y
        ) {
          world.playerY = plat.y - PLAYER_H
          world.playerVy = 0
          world.onGround = true
          world.jumpsLeft = 2
          continue
        }

        // Head-bump ? block from underneath (classic Mario coin pop!)
        if (
          plat.kind !== "pipe" &&
          world.playerVy < 0 &&
          prevY >= plat.y + plat.h - 4 &&
          world.playerY <= plat.y + plat.h
        ) {
          world.playerY = plat.y + plat.h
          world.playerVy = 60
          if (plat.kind === "question" && !plat.used) {
            plat.used = true
            world.bonus += 25
            world.popups.push({
              x: plat.x + plat.w / 2,
              y: plat.y - 6,
              text: "+25",
              ttl: 0.65,
            })
          }
          continue
        }

        // Side collision with solid pipe ends run
        if (
          plat.kind === "pipe" &&
          world.playerY + PLAYER_H > plat.y + 6 &&
          world.playerY < plat.y + plat.h &&
          world.playerX + PLAYER_W > plat.x + 2 &&
          world.playerX < plat.x + plat.w - 2
        ) {
          statusRef.current = "gameover"
          setStatus("gameover")
          const finalScore = Math.floor(world.distance) + world.bonus
          setScore(finalScore)
          syncBest(finalScore)
          return
        }
      }

      // Coins
      for (const coin of world.coins) {
        coin.x -= world.speed * dt
        if (coin.collected) continue

        const dx = world.playerX + PLAYER_W / 2 - coin.x
        const dy = world.playerY + PLAYER_H / 2 - coin.y
        if (dx * dx + dy * dy < (coin.r + 12) * (coin.r + 12)) {
          coin.collected = true
          world.bonus += 10
          world.popups.push({
            x: coin.x,
            y: coin.y - 6,
            text: "+10",
            ttl: 0.55,
          })
        }
      }

      // Enemies (stomp from above = bounce +20; side hit = gameover)
      for (const enemy of world.enemies) {
        enemy.x += (enemy.vx - world.speed) * dt
        if (enemy.squashed) continue

        const hitX =
          world.playerX + PLAYER_W - 2 > enemy.x &&
          world.playerX + 2 < enemy.x + enemy.w
        const hitY =
          world.playerY + PLAYER_H > enemy.y &&
          world.playerY < enemy.y + enemy.h

        if (hitX && hitY) {
          const isStomp =
            world.playerVy > 0 && prevY + PLAYER_H <= enemy.y + 10
          if (isStomp) {
            enemy.squashed = true
            world.playerVy = STOMP_BOUNCE_VY
            world.jumpsLeft = 1
            world.bonus += 20
            world.popups.push({
              x: enemy.x + enemy.w / 2,
              y: enemy.y - 6,
              text: "+20",
              ttl: 0.65,
            })
          } else {
            statusRef.current = "gameover"
            setStatus("gameover")
            const finalScore = Math.floor(world.distance) + world.bonus
            setScore(finalScore)
            syncBest(finalScore)
            return
          }
        }
      }

      // Popups & cleanup
      world.popups = world.popups
        .map((p) => ({ ...p, y: p.y - dt * 28, ttl: p.ttl - dt }))
        .filter((p) => p.ttl > 0)
      world.platforms = world.platforms.filter((p) => p.x + p.w > -40)
      world.coins = world.coins.filter((c) => !c.collected && c.x > -20)
      world.enemies = world.enemies.filter((e) => !e.squashed && e.x + e.w > -30)

      const liveScore = Math.floor(world.distance) + world.bonus
      if (liveScore !== lastReportedScore) {
        lastReportedScore = liveScore
        setScore(liveScore)
        syncBest(liveScore)
      }
    }

    const drawFrame = () => {
      const world = worldRef.current
      const palette = readThemePalette()

      ctx.fillStyle = palette.bg
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H)

      // Subtle horizon grid lines
      ctx.strokeStyle = palette.border
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, GROUND_Y)
      ctx.lineTo(CANVAS_W, GROUND_Y)
      ctx.stroke()

      // Scrolling ground ticks
      const offset = (world.distance * 12) % 24
      ctx.fillStyle = palette.border
      for (let x = -offset; x < CANVAS_W; x += 24) {
        ctx.fillRect(x, GROUND_Y + 6, 12, 2)
        ctx.fillRect(x + 8, GROUND_Y + 14, 8, 2)
      }

      // Platforms & pipes
      for (const plat of world.platforms) {
        if (plat.kind === "pipe") {
          ctx.fillStyle = palette.brandSoft
          ctx.fillRect(plat.x + 2, plat.y + 8, plat.w - 4, plat.h - 8)
          ctx.fillStyle = palette.brand
          ctx.fillRect(plat.x, plat.y, plat.w, 8)
          ctx.strokeStyle = palette.brand
          ctx.strokeRect(plat.x + 2.5, plat.y + 8.5, plat.w - 5, plat.h - 9)
        } else if (plat.kind === "question") {
          ctx.fillStyle = plat.used ? palette.card : palette.brandSoft
          ctx.fillRect(plat.x, plat.y, plat.w, plat.h)
          ctx.strokeStyle = plat.used ? palette.border : palette.brand
          ctx.strokeRect(plat.x + 0.5, plat.y + 0.5, plat.w - 1, plat.h - 1)
          ctx.fillStyle = plat.used ? palette.muted : palette.brand
          ctx.font = "bold 10px monospace"
          ctx.textAlign = "center"
          ctx.fillText(plat.used ? "·" : "?", plat.x + plat.w / 2, plat.y + 10.5)
        } else {
          ctx.fillStyle = palette.card
          ctx.fillRect(plat.x, plat.y, plat.w, plat.h)
          ctx.strokeStyle = palette.border
          ctx.strokeRect(plat.x + 0.5, plat.y + 0.5, plat.w - 1, plat.h - 1)
        }
      }

      // Coins
      for (const coin of world.coins) {
        if (coin.collected) continue
        ctx.beginPath()
        ctx.arc(coin.x, coin.y, coin.r, 0, Math.PI * 2)
        ctx.fillStyle = palette.brand
        ctx.fill()
        ctx.beginPath()
        ctx.arc(coin.x, coin.y, coin.r - 2.5, 0, Math.PI * 2)
        ctx.fillStyle = palette.bg
        ctx.fill()
      }

      // Enemies (Bug Goombas)
      for (const enemy of world.enemies) {
        if (enemy.squashed) continue
        ctx.fillStyle = palette.destructive
        ctx.beginPath()
        ctx.roundRect(enemy.x, enemy.y, enemy.w, enemy.h, 4)
        ctx.fill()
        // Eyes
        ctx.fillStyle = palette.bg
        ctx.fillRect(enemy.x + 4, enemy.y + 5, 3, 3)
        ctx.fillRect(enemy.x + 12, enemy.y + 5, 3, 3)
      }

      // Player (Emerald Cap Hero)
      ctx.fillStyle = palette.fg
      ctx.beginPath()
      ctx.roundRect(world.playerX, world.playerY + 5, PLAYER_W, PLAYER_H - 5, 4)
      ctx.fill()
      // Cap visor
      ctx.fillStyle = palette.brand
      ctx.fillRect(world.playerX - 1, world.playerY, PLAYER_W + 4, 6)
      // Eye
      ctx.fillStyle = palette.bg
      ctx.fillRect(world.playerX + 13, world.playerY + 9, 3, 3)

      // Floating score popups
      ctx.font = "bold 11px monospace"
      ctx.textAlign = "center"
      ctx.fillStyle = palette.brand
      for (const popup of world.popups) {
        ctx.fillText(popup.text, popup.x, popup.y)
      }
    }

    const loop = (now: number) => {
      const dt = Math.min(0.04, (now - lastTime) / 1000)
      lastTime = now

      if (statusRef.current === "playing") {
        stepPhysics(dt)
      }
      drawFrame()
      rafId = window.requestAnimationFrame(loop)
    }

    rafId = window.requestAnimationFrame(loop)
    return () => window.cancelAnimationFrame(rafId)
  }, [syncBest])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="border-brand-border bg-brand-soft font-mono text-brand tabular-nums"
          >
            {locale === "en" ? "Score" : "Skor"}: {score}
          </Badge>
          <Badge variant="secondary" className="font-mono tabular-nums">
            {locale === "en" ? "Best" : "Terbaik"}: {best}
          </Badge>
        </div>

        <Button size="sm" onClick={startGame}>
          {status === "idle" ? (
            <PlayIcon data-icon="inline-start" />
          ) : (
            <RotateCcwIcon data-icon="inline-start" />
          )}
          {status === "idle"
            ? locale === "en"
              ? "Start"
              : "Mulai"
            : locale === "en"
              ? "Restart"
              : "Main Lagi"}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        {locale === "en"
          ? "Press Space / ↑ (double-jump enabled). Stomp bugs from above (+20), bump ? blocks (+25), and collect coins (+10)."
          : "Tekan Spasi / ↑ (bisa double-jump). Injak bug dari atas (+20), sundul blok ? (+25), dan ambil koin (+10)."}
      </p>

      <div
        className="relative overflow-hidden rounded-lg border bg-background"
        onClick={triggerJump}
        role="presentation"
      >
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="block h-auto w-full cursor-pointer select-none"
        />

        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/75 backdrop-blur-[2px]">
            <span className="font-mono text-sm font-semibold text-foreground">
              {status === "gameover"
                ? locale === "en"
                  ? `Game Over · Score ${score}`
                  : `Selesai · Skor ${score}`
                : locale === "en"
                  ? "Space / ↑ / Click to Jump"
                  : "Spasi / ↑ / Klik untuk Lompat"}
            </span>
            <Button
              size="sm"
              onClick={(event) => {
                event.stopPropagation()
                startGame()
              }}
            >
              <PlayIcon data-icon="inline-start" />
              {status === "gameover"
                ? locale === "en"
                  ? "Play Again"
                  : "Main Lagi"
                : locale === "en"
                  ? "Play Bug Hopper"
                  : "Mulai Bug Hopper"}
            </Button>
          </div>
        )}
      </div>

      <div className="flex justify-center sm:hidden">
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          onClick={triggerJump}
        >
          <ArrowUpIcon data-icon="inline-start" />
          {locale === "en" ? "Jump / Double Jump" : "Lompat / Lompat Ganda"}
        </Button>
      </div>
    </div>
  )
}
