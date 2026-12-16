import * as React from "react"
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  HeartIcon,
  PlayIcon,
  RotateCcwIcon,
  SwordIcon,
} from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

type RpgStatus = "idle" | "playing" | "gameover"
type TileType = "floor" | "wall"
type Facing = "up" | "down" | "left" | "right"

interface Enemy {
  id: number
  x: number
  y: number
  hp: number
  maxHp: number
  atk: number
  xpReward: number
  isBoss: boolean
  hurtFlash: number
}

interface Chest {
  id: number
  x: number
  y: number
  kind: "potion" | "sword"
  opened: boolean
}

interface Popup {
  x: number
  y: number
  text: string
  isBad?: boolean
  ttl: number
}

interface SlashFx {
  x: number
  y: number
  ttl: number
}

interface RpgHud {
  floor: number
  level: number
  hp: number
  maxHp: number
  atk: number
  xp: number
  nextXp: number
  enemiesLeft: number
  logEn: string
  logId: string
}

interface RpgWorld {
  grid: TileType[][]
  px: number
  py: number
  facing: Facing
  floor: number
  level: number
  hp: number
  maxHp: number
  atk: number
  xp: number
  nextXp: number
  portalX: number
  portalY: number
  enemies: Enemy[]
  chests: Chest[]
  popups: Popup[]
  slashes: SlashFx[]
  heroHurtFlash: number
  logEn: string
  logId: string
}

const COLS = 15
const ROWS = 9
const TILE = 30
const CANVAS_W = COLS * TILE
const CANVAS_H = ROWS * TILE
const BEST_FLOOR_KEY = "ed_rpg_best_floor"

function readBestFloor(): number {
  try {
    const raw = window.localStorage.getItem(BEST_FLOOR_KEY)
    const parsed = raw ? Number.parseInt(raw, 10) : 1
    return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1
  } catch {
    return 1
  }
}

function generateFloor(
  floor: number,
  carry?: { level: number; hp: number; maxHp: number; atk: number; xp: number; nextXp: number }
): RpgWorld {
  const grid: TileType[][] = Array.from({ length: ROWS }, (_, y) =>
    Array.from({ length: COLS }, (_, x) =>
      x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1 ? "wall" : "floor"
    )
  )

  // Place deterministic-safe interior pillars leaving clear corridors
  const pillarCandidates: [number, number][] = [
    [4, 2],
    [4, 6],
    [7, 4],
    [10, 2],
    [10, 6],
    [6, 2],
    [8, 6],
  ]
  const pillarCount = 3 + (floor % 3)
  for (let i = 0; i < pillarCount; i += 1) {
    const [wx, wy] = pillarCandidates[(i + floor) % pillarCandidates.length]
    grid[wy][wx] = "wall"
  }

  const occupied = new Set<string>(["2,4", `${COLS - 2},4`])
  const pickOpenCell = (minX: number): { x: number; y: number } => {
    for (let tries = 0; tries < 60; tries += 1) {
      const x = minX + Math.floor(Math.random() * (COLS - 2 - minX))
      const y = 1 + Math.floor(Math.random() * (ROWS - 2))
      const key = `${x},${y}`
      if (grid[y][x] === "floor" && !occupied.has(key)) {
        occupied.add(key)
        return { x, y }
      }
    }
    return { x: COLS - 3, y: 2 }
  }

  const enemyCount = Math.min(6, 2 + floor)
  const enemies: Enemy[] = Array.from({ length: enemyCount }, (_, idx) => {
    const pos = pickOpenCell(5)
    const isBoss = floor % 2 === 0 && idx === 0
    const maxHp = isBoss ? 28 + floor * 9 : 14 + floor * 5
    return {
      id: floor * 100 + idx,
      x: pos.x,
      y: pos.y,
      hp: maxHp,
      maxHp,
      atk: isBoss ? 6 + floor * 2 : 4 + Math.floor(floor * 1.4),
      xpReward: isBoss ? 24 : 12 + floor * 2,
      isBoss,
      hurtFlash: 0,
    }
  })

  const chestPos = pickOpenCell(3)
  const chests: Chest[] = [
    {
      id: floor * 10 + 1,
      x: chestPos.x,
      y: chestPos.y,
      kind: floor % 2 === 1 ? "sword" : "potion",
      opened: false,
    },
  ]

  const base = carry ?? {
    level: 1,
    hp: 50,
    maxHp: 50,
    atk: 9,
    xp: 0,
    nextXp: 30,
  }

  return {
    grid,
    px: 2,
    py: 4,
    facing: "right",
    floor,
    level: base.level,
    hp: base.hp,
    maxHp: base.maxHp,
    atk: base.atk,
    xp: base.xp,
    nextXp: base.nextXp,
    portalX: COLS - 2,
    portalY: 4,
    enemies,
    chests,
    popups: [],
    slashes: [],
    heroHurtFlash: 0,
    logEn: `Entered Floor ${floor}. Clear ${enemyCount} bugs to unlock the portal.`,
    logId: `Masuk Lantai ${floor}. Kalahkan ${enemyCount} bug untuk membuka portal.`,
  }
}

function toHud(world: RpgWorld): RpgHud {
  return {
    floor: world.floor,
    level: world.level,
    hp: world.hp,
    maxHp: world.maxHp,
    atk: world.atk,
    xp: world.xp,
    nextXp: world.nextXp,
    enemiesLeft: world.enemies.length,
    logEn: world.logEn,
    logId: world.logId,
  }
}

function readPalette() {
  const styles = window.getComputedStyle(document.documentElement)
  const get = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback
  return {
    bg: get("--background", "#09090b"),
    card: get("--card", "#18181b"),
    muted: get("--muted", "#27272a"),
    border: get("--border", "#3f3f46"),
    fg: get("--foreground", "#fafafa"),
    mutedFg: get("--muted-foreground", "#a1a1aa"),
    brand: get("--accent-emerald", "#10b981"),
    brandSoft: get("--accent-emerald-soft", "#064e3b"),
    destructive: get("--destructive", "#ef4444"),
  }
}

export function PixelRpg() {
  const { locale } = useLanguage()
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const worldRef = React.useRef<RpgWorld>(generateFloor(1))
  const statusRef = React.useRef<RpgStatus>("idle")

  const [status, setStatus] = React.useState<RpgStatus>("idle")
  const [bestFloor, setBestFloor] = React.useState<number>(readBestFloor)
  const [hud, setHud] = React.useState<RpgHud>(() => toHud(generateFloor(1)))

  const recordBestFloor = React.useCallback((floor: number) => {
    setBestFloor((prev) => {
      if (floor > prev) {
        try {
          window.localStorage.setItem(BEST_FLOOR_KEY, String(floor))
        } catch {
          // Ignore storage errors
        }
        return floor
      }
      return prev
    })
  }, [])

  const syncHud = React.useCallback(() => {
    setHud(toHud(worldRef.current))
  }, [])

  const startGame = React.useCallback(() => {
    const fresh = generateFloor(1)
    worldRef.current = fresh
    statusRef.current = "playing"
    setStatus("playing")
    setHud(toHud(fresh))
  }, [])

  const runEnemyTurn = React.useCallback(
    (world: RpgWorld) => {
      for (const enemy of world.enemies) {
        const dx = world.px - enemy.x
        const dy = world.py - enemy.y
        const dist = Math.abs(dx) + Math.abs(dy)

        if (dist === 1) {
          // Enemy strikes hero
          const dmg = Math.max(2, enemy.atk)
          world.hp = Math.max(0, world.hp - dmg)
          world.heroHurtFlash = 0.25
          world.popups.push({
            x: world.px * TILE + TILE / 2,
            y: world.py * TILE + 6,
            text: `-${dmg}`,
            isBad: true,
            ttl: 0.6,
          })
          world.logEn = `${enemy.isBoss ? "Boss Glitch" : "Bug Slime"} hit you for ${dmg} dmg.`
          world.logId = `${enemy.isBoss ? "Boss Glitch" : "Bug Slime"} menyerangmu sebesar ${dmg} dmg.`

          if (world.hp <= 0) {
            statusRef.current = "gameover"
            setStatus("gameover")
            world.logEn = `Defeated on Floor ${world.floor} (LVL ${world.level}).`
            world.logId = `Kalah di Lantai ${world.floor} (LVL ${world.level}).`
            return
          }
          continue
        }

        if (dist <= 6) {
          const stepX = dx === 0 ? 0 : dx > 0 ? 1 : -1
          const stepY = dy === 0 ? 0 : dy > 0 ? 1 : -1
          const candidates: [number, number][] =
            Math.abs(dx) >= Math.abs(dy)
              ? [
                  [enemy.x + stepX, enemy.y],
                  [enemy.x, enemy.y + stepY],
                ]
              : [
                  [enemy.x, enemy.y + stepY],
                  [enemy.x + stepX, enemy.y],
                ]

          for (const [nx, ny] of candidates) {
            const blockedByWall = world.grid[ny]?.[nx] !== "floor"
            const blockedByHero = nx === world.px && ny === world.py
            const blockedByOther = world.enemies.some(
              (other) => other.id !== enemy.id && other.x === nx && other.y === ny
            )
            if (!blockedByWall && !blockedByHero && !blockedByOther) {
              enemy.x = nx
              enemy.y = ny
              break
            }
          }
        }
      }
    },
    []
  )

  const attackEnemy = React.useCallback((world: RpgWorld, target: Enemy) => {
    const isCrit = Math.random() < 0.22
    const dmg = isCrit ? Math.round(world.atk * 1.6) : world.atk
    target.hp -= dmg
    target.hurtFlash = 0.22
    world.slashes.push({ x: target.x, y: target.y, ttl: 0.18 })
    world.popups.push({
      x: target.x * TILE + TILE / 2,
      y: target.y * TILE + 6,
      text: isCrit ? `CRIT -${dmg}` : `-${dmg}`,
      ttl: 0.65,
    })

    if (target.hp <= 0) {
      world.enemies = world.enemies.filter((e) => e.id !== target.id)
      world.xp += target.xpReward
      world.logEn = `Defeated ${target.isBoss ? "Boss Glitch" : "Bug Slime"} (+${target.xpReward} XP)!`
      world.logId = `Mengalahkan ${target.isBoss ? "Boss Glitch" : "Bug Slime"} (+${target.xpReward} XP)!`

      if (world.xp >= world.nextXp) {
        world.xp -= world.nextXp
        world.level += 1
        world.nextXp = Math.round(world.nextXp * 1.35)
        world.maxHp += 12
        world.hp = world.maxHp
        world.atk += 3
        world.popups.push({
          x: world.px * TILE + TILE / 2,
          y: world.py * TILE - 4,
          text: `LVL ${world.level}!`,
          ttl: 0.95,
        })
        world.logEn = `Level Up → LVL ${world.level}! Full HP & +3 ATK.`
        world.logId = `Naik Level → LVL ${world.level}! HP penuh & +3 ATK.`
      }
    } else {
      world.logEn = `Slashed ${target.isBoss ? "Boss" : "Bug"} for ${dmg} dmg (${target.hp}/${target.maxHp} HP).`
      world.logId = `Menebas ${target.isBoss ? "Boss" : "Bug"} ${dmg} dmg (sisa ${target.hp}/${target.maxHp} HP).`
    }
  }, [])

  const performMoveOrAttack = React.useCallback(
    (dx: number, dy: number) => {
      if (statusRef.current !== "playing") {
        if (statusRef.current === "idle") {
          startGame()
        }
        return
      }

      const world = worldRef.current
      if (dx > 0) world.facing = "right"
      else if (dx < 0) world.facing = "left"
      else if (dy > 0) world.facing = "down"
      else if (dy < 0) world.facing = "up"

      const nx = world.px + dx
      const ny = world.py + dy

      // Bump into enemy → melee attack
      const target = world.enemies.find((e) => e.x === nx && e.y === ny)
      if (target) {
        attackEnemy(world, target)
        runEnemyTurn(world)
        syncHud()
        return
      }

      if (world.grid[ny]?.[nx] !== "floor") {
        return
      }

      world.px = nx
      world.py = ny

      // Open chest if stepped on
      const chest = world.chests.find((c) => !c.opened && c.x === nx && c.y === ny)
      if (chest) {
        chest.opened = true
        if (chest.kind === "potion") {
          const heal = 25
          world.hp = Math.min(world.maxHp, world.hp + heal)
          world.popups.push({
            x: nx * TILE + TILE / 2,
            y: ny * TILE + 4,
            text: `+${heal} HP`,
            ttl: 0.75,
          })
          world.logEn = `Found Potion Chest (+${heal} HP)!`
          world.logId = `Menemukan Peti Potion (+${heal} HP)!`
        } else {
          world.atk += 3
          world.popups.push({
            x: nx * TILE + TILE / 2,
            y: ny * TILE + 4,
            text: "+3 ATK",
            ttl: 0.75,
          })
          world.logEn = "Found Emerald Blade (+3 ATK)!"
          world.logId = "Menemukan Pedang Emerald (+3 ATK)!"
        }
      }

      // Portal to next floor once all enemies cleared
      if (
        world.enemies.length === 0 &&
        nx === world.portalX &&
        ny === world.portalY
      ) {
        const nextFloor = world.floor + 1
        recordBestFloor(nextFloor)
        const nextWorld = generateFloor(nextFloor, {
          level: world.level,
          hp: Math.min(world.maxHp, world.hp + 10),
          maxHp: world.maxHp,
          atk: world.atk,
          xp: world.xp,
          nextXp: world.nextXp,
        })
        worldRef.current = nextWorld
        syncHud()
        return
      }

      runEnemyTurn(world)
      syncHud()
    },
    [attackEnemy, recordBestFloor, runEnemyTurn, startGame, syncHud]
  )

  const performSwordSwing = React.useCallback(() => {
    if (statusRef.current !== "playing") {
      startGame()
      return
    }
    const world = worldRef.current
    const adjacent = world.enemies.filter(
      (e) => Math.abs(e.x - world.px) + Math.abs(e.y - world.py) === 1
    )

    if (adjacent.length === 0) {
      const fxX =
        world.px + (world.facing === "right" ? 1 : world.facing === "left" ? -1 : 0)
      const fxY =
        world.py + (world.facing === "down" ? 1 : world.facing === "up" ? -1 : 0)
      world.slashes.push({ x: fxX, y: fxY, ttl: 0.16 })
      return
    }

    for (const enemy of adjacent) {
      attackEnemy(world, enemy)
    }
    runEnemyTurn(world)
    syncHud()
  }, [attackEnemy, runEnemyTurn, startGame, syncHud])

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key
      if (key === "ArrowUp" || key === "w" || key === "W") {
        event.preventDefault()
        event.stopPropagation()
        performMoveOrAttack(0, -1)
      } else if (key === "ArrowDown" || key === "s" || key === "S") {
        event.preventDefault()
        event.stopPropagation()
        performMoveOrAttack(0, 1)
      } else if (key === "ArrowLeft" || key === "a" || key === "A") {
        event.preventDefault()
        event.stopPropagation()
        performMoveOrAttack(-1, 0)
      } else if (key === "ArrowRight" || key === "d" || key === "D") {
        event.preventDefault()
        event.stopPropagation()
        performMoveOrAttack(1, 0)
      } else if (key === " ") {
        event.preventDefault()
        event.stopPropagation()
        performSwordSwing()
      }
    }

    window.addEventListener("keydown", handleKeyDown, { capture: true })
    return () =>
      window.removeEventListener("keydown", handleKeyDown, { capture: true })
  }, [performMoveOrAttack, performSwordSwing])

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext("2d")
    if (!ctx) return undefined

    let rafId = 0
    let lastTime = performance.now()

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      const world = worldRef.current
      const pal = readPalette()

      // Decay animation timers
      if (world.heroHurtFlash > 0) {
        world.heroHurtFlash = Math.max(0, world.heroHurtFlash - dt)
      }
      for (const e of world.enemies) {
        if (e.hurtFlash > 0) e.hurtFlash = Math.max(0, e.hurtFlash - dt)
      }
      world.slashes = world.slashes
        .map((s) => ({ ...s, ttl: s.ttl - dt }))
        .filter((s) => s.ttl > 0)
      world.popups = world.popups
        .map((p) => ({ ...p, y: p.y - dt * 24, ttl: p.ttl - dt }))
        .filter((p) => p.ttl > 0)

      ctx.imageSmoothingEnabled = false
      ctx.fillStyle = pal.bg
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H)

      // Draw pixel dungeon grid
      for (let y = 0; y < ROWS; y += 1) {
        for (let x = 0; x < COLS; x += 1) {
          const px = x * TILE
          const py = y * TILE
          if (world.grid[y][x] === "wall") {
            ctx.fillStyle = pal.muted
            ctx.fillRect(px + 1, py + 1, TILE - 2, TILE - 2)
            ctx.fillStyle = pal.border
            ctx.fillRect(px + 3, py + 3, TILE - 6, 4)
            ctx.fillRect(px + 3, py + TILE - 7, TILE - 6, 3)
          } else {
            ctx.fillStyle = (x + y) % 2 === 0 ? pal.bg : pal.card
            ctx.fillRect(px, py, TILE, TILE)
          }
        }
      }

      // Portal tile (unlocked when enemiesLeft === 0)
      const portalUnlocked = world.enemies.length === 0
      const ptx = world.portalX * TILE
      const pty = world.portalY * TILE
      ctx.fillStyle = portalUnlocked ? pal.brandSoft : pal.muted
      ctx.fillRect(ptx + 3, pty + 3, TILE - 6, TILE - 6)
      ctx.strokeStyle = portalUnlocked ? pal.brand : pal.border
      ctx.lineWidth = 2
      ctx.strokeRect(ptx + 4, pty + 4, TILE - 8, TILE - 8)
      ctx.fillStyle = portalUnlocked ? pal.brand : pal.mutedFg
      ctx.font = "bold 11px monospace"
      ctx.textAlign = "center"
      ctx.fillText(portalUnlocked ? "GO" : "••", ptx + TILE / 2, pty + 19)

      // Treasure chests
      for (const chest of world.chests) {
        if (chest.opened) continue
        const cx = chest.x * TILE
        const cy = chest.y * TILE
        ctx.fillStyle = pal.brandSoft
        ctx.fillRect(cx + 6, cy + 9, TILE - 12, TILE - 14)
        ctx.fillStyle = pal.brand
        ctx.fillRect(cx + 6, cy + 9, TILE - 12, 5)
        ctx.fillStyle = pal.fg
        ctx.fillRect(cx + 13, cy + 13, 4, 4)
      }

      // Enemies (pixel bug slimes & bosses)
      for (const enemy of world.enemies) {
        const ex = enemy.x * TILE
        const ey = enemy.y * TILE
        const pad = enemy.isBoss ? 3 : 6
        ctx.fillStyle = enemy.hurtFlash > 0 ? pal.fg : pal.destructive
        ctx.fillRect(ex + pad, ey + pad + 2, TILE - pad * 2, TILE - pad * 2 - 2)
        // Pixel eyes
        ctx.fillStyle = pal.bg
        ctx.fillRect(ex + 9, ey + 12, 3, 3)
        ctx.fillRect(ex + TILE - 12, ey + 12, 3, 3)
        // Mini HP bar above enemy
        const ratio = Math.max(0, enemy.hp / enemy.maxHp)
        ctx.fillStyle = pal.muted
        ctx.fillRect(ex + 4, ey + 2, TILE - 8, 3)
        ctx.fillStyle = pal.destructive
        ctx.fillRect(ex + 4, ey + 2, Math.round((TILE - 8) * ratio), 3)
      }

      // Hero knight sprite (pixel art)
      const hx = world.px * TILE
      const hy = world.py * TILE
      // Body
      ctx.fillStyle = world.heroHurtFlash > 0 ? pal.destructive : pal.fg
      ctx.fillRect(hx + 7, hy + 10, 16, 14)
      // Emerald helmet & plume
      ctx.fillStyle = pal.brand
      ctx.fillRect(hx + 6, hy + 4, 18, 7)
      ctx.fillRect(hx + 11, hy + 2, 8, 3)
      // Eyes based on facing
      ctx.fillStyle = pal.bg
      const eyeOffset = world.facing === "left" ? -2 : world.facing === "right" ? 2 : 0
      ctx.fillRect(hx + 10 + eyeOffset, hy + 12, 3, 3)
      ctx.fillRect(hx + 17 + eyeOffset, hy + 12, 3, 3)
      // Pixel sword blade
      ctx.fillStyle = pal.brand
      if (world.facing === "left") {
        ctx.fillRect(hx + 2, hy + 13, 5, 3)
      } else {
        ctx.fillRect(hx + 23, hy + 13, 5, 3)
      }

      // Sword slash FX
      for (const slash of world.slashes) {
        const sx = slash.x * TILE
        const sy = slash.y * TILE
        ctx.strokeStyle = pal.brand
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(sx + 6, sy + 6)
        ctx.lineTo(sx + TILE - 6, sy + TILE - 6)
        ctx.moveTo(sx + TILE - 6, sy + 6)
        ctx.lineTo(sx + 6, sy + TILE - 6)
        ctx.stroke()
      }

      // Floating damage & XP popups
      ctx.font = "bold 11px monospace"
      ctx.textAlign = "center"
      for (const pop of world.popups) {
        ctx.fillStyle = pop.isBad ? pal.destructive : pal.brand
        ctx.fillText(pop.text, pop.x, pop.y)
      }

      rafId = window.requestAnimationFrame(render)
    }

    rafId = window.requestAnimationFrame(render)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  const hpPct = Math.max(0, Math.round((hud.hp / hud.maxHp) * 100))

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge
            variant="outline"
            className="border-brand-border bg-brand-soft font-mono text-brand tabular-nums"
          >
            {locale === "en" ? "Floor" : "Lantai"} {hud.floor}
          </Badge>
          <Badge variant="secondary" className="font-mono tabular-nums">
            LVL {hud.level}
          </Badge>
          <Badge variant="outline" className="gap-1 font-mono tabular-nums">
            <HeartIcon className="size-3 text-destructive" />
            {hud.hp}/{hud.maxHp}
          </Badge>
          <Badge variant="outline" className="gap-1 font-mono tabular-nums">
            <SwordIcon className="size-3 text-brand" />
            ATK {hud.atk}
          </Badge>
          <Badge variant="outline" className="font-mono tabular-nums">
            XP {hud.xp}/{hud.nextXp}
          </Badge>
          <Badge variant="outline" className="font-mono tabular-nums">
            {locale === "en" ? "Best" : "Terbaik"}: F{bestFloor}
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
              ? "Start Quest"
              : "Mulai Quest"
            : locale === "en"
              ? "Restart"
              : "Ulang"}
        </Button>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full transition-all duration-150",
            hpPct > 35 ? "bg-brand" : "bg-destructive"
          )}
          style={{ width: `${hpPct}%` }}
        />
      </div>

      <div className="relative overflow-hidden rounded-lg border bg-background">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="block h-auto w-full select-none"
          style={{ imageRendering: "pixelated" }}
        />

        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/80 backdrop-blur-[2px]">
            <span className="font-mono text-sm font-semibold text-foreground">
              {status === "gameover"
                ? locale === "en"
                  ? `Fallen on Floor ${hud.floor} · LVL ${hud.level}`
                  : `Gugur di Lantai ${hud.floor} · LVL ${hud.level}`
                : locale === "en"
                  ? "Arrow Keys / WASD to Move · Space to Slash"
                  : "Panah / WASD untuk Jalan · Spasi untuk Menebas"}
            </span>
            <Button size="sm" onClick={startGame}>
              <PlayIcon data-icon="inline-start" />
              {status === "gameover"
                ? locale === "en"
                  ? "Try Again"
                  : "Coba Lagi"
                : locale === "en"
                  ? "Enter Dungeon"
                  : "Masuk Dungeon"}
            </Button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border bg-muted/30 px-3 py-1.5 text-xs text-muted-foreground">
        <span>{locale === "en" ? hud.logEn : hud.logId}</span>
        <span className="shrink-0 font-mono text-foreground tabular-nums">
          {hud.enemiesLeft === 0
            ? locale === "en"
              ? "Portal Open → GO"
              : "Portal Terbuka → GO"
            : `${locale === "en" ? "Bugs left" : "Sisa bug"}: ${hud.enemiesLeft}`}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 sm:hidden">
        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => performMoveOrAttack(-1, 0)}
            aria-label="Left"
          >
            <ArrowLeftIcon />
          </Button>
          <div className="flex flex-col gap-1.5">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => performMoveOrAttack(0, -1)}
              aria-label="Up"
            >
              <ArrowUpIcon />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => performMoveOrAttack(0, 1)}
              aria-label="Down"
            >
              <ArrowDownIcon />
            </Button>
          </div>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => performMoveOrAttack(1, 0)}
            aria-label="Right"
          >
            <ArrowRightIcon />
          </Button>
        </div>

        <Button size="sm" onClick={performSwordSwing}>
          <SwordIcon data-icon="inline-start" />
          {locale === "en" ? "Slash" : "Tebas"}
        </Button>
      </div>
    </div>
  )
}
