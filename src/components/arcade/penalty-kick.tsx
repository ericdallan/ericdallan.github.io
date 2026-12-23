import * as React from "react"
import { PlayIcon, RotateCcwIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

type GameStatus = "idle" | "playing" | "gameover"
type KickMode = "penalty" | "freekick"
type ShotTechnique = "driven" | "finesse" | "dipping" | "panenka"

interface TechniqueSpec {
  speed: number
  arcLift: number
  curveMult: number
  spread: number
  bonusPts: number
}

const TECHNIQUE_SPECS: Record<ShotTechnique, TechniqueSpec> = {
  driven: {
    speed: 0.062,
    arcLift: 8,
    curveMult: 0.55,
    spread: 11,
    bonusPts: 0,
  },
  finesse: {
    speed: 0.044,
    arcLift: 36,
    curveMult: 1.65,
    spread: 4,
    bonusPts: 0,
  },
  dipping: {
    speed: 0.039,
    arcLift: 92,
    curveMult: 0.85,
    spread: 6,
    bonusPts: 1,
  },
  panenka: {
    speed: 0.024,
    arcLift: 118,
    curveMult: 0.35,
    spread: 5,
    bonusPts: 2,
  },
}

interface KickBanner {
  text: string
  color: string
  ttl: number
}

interface PenaltyWorld {
  mode: KickMode
  technique: ShotTechnique
  shotHeightZone: "LOW" | "MID" | "HIGH"
  // Ball trajectory (t from 0 -> 1)
  kicking: boolean
  kickT: number
  startX: number
  startY: number
  targetX: number
  targetY: number
  curveX: number
  ballX: number
  ballY: number
  ballScale: number
  ballRot: number
  resolved: boolean
  // Aim reticle
  aimX: number
  aimY: number
  isDraggingCurve: boolean
  dragOriginX: number
  dragCurX: number
  // Goalkeeper (2D dive: X and Y!)
  keeperX: number
  keeperY: number
  keeperTargetX: number
  keeperTargetY: number
  keeperDiveDir: -1 | 0 | 1
  keeperDiveT: number
  // Anti-spam shot history so keeper learns repeated corners/top-bins
  lastShotZone: "left" | "center" | "right" | null
  repeatZoneCount: number
  lastShotHigh: boolean
  repeatHighCount: number
  // Wall (freekick mode)
  wallX: number
  wallJumpT: number
  // Net ripple
  netRipple: number
  // Round state
  goals: number
  streak: number
  missesLeft: number
  score: number
  resetDelay: number
  banner: KickBanner | null
}

const CANVAS_W = 520
const CANVAS_H = 300
const GOAL_LEFT = 110
const GOAL_RIGHT = 410
const GOAL_TOP = 54
const GOAL_BOTTOM = 166
const GOAL_W = GOAL_RIGHT - GOAL_LEFT
const GOAL_H = GOAL_BOTTOM - GOAL_TOP
const SPOT_X = CANVAS_W / 2
const SPOT_Y = 258
const MAX_MISSES = 3
const BEST_KEY = "ed_penalty_best"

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

function createInitialWorld(
  mode: KickMode,
  technique: ShotTechnique = "finesse"
): PenaltyWorld {
  return {
    mode,
    technique,
    shotHeightZone: "MID",
    kicking: false,
    kickT: 0,
    startX: SPOT_X,
    startY: SPOT_Y,
    targetX: SPOT_X,
    targetY: GOAL_TOP + GOAL_H * 0.45,
    curveX: 0,
    ballX: SPOT_X,
    ballY: SPOT_Y,
    ballScale: 1,
    ballRot: 0,
    resolved: false,
    aimX: SPOT_X,
    aimY: GOAL_TOP + GOAL_H * 0.45,
    isDraggingCurve: false,
    dragOriginX: 0,
    dragCurX: 0,
    keeperX: CANVAS_W / 2,
    keeperY: GOAL_BOTTOM - 28,
    keeperTargetX: CANVAS_W / 2,
    keeperTargetY: GOAL_BOTTOM - 28,
    keeperDiveDir: 0,
    keeperDiveT: 0,
    lastShotZone: null,
    repeatZoneCount: 0,
    lastShotHigh: false,
    repeatHighCount: 0,
    wallX: CANVAS_W / 2 - 36,
    wallJumpT: 0,
    netRipple: 0,
    goals: 0,
    streak: 0,
    missesLeft: MAX_MISSES,
    score: 0,
    resetDelay: 0,
    banner: null,
  }
}

export function PenaltyKick() {
  const { locale } = useLanguage()
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const worldRef = React.useRef<PenaltyWorld>(createInitialWorld("penalty"))
  const statusRef = React.useRef<GameStatus>("idle")

  const [mode, setMode] = React.useState<KickMode>("penalty")
  const [technique, setTechnique] = React.useState<ShotTechnique>("finesse")
  const [status, setStatus] = React.useState<GameStatus>("idle")
  const [score, setScore] = React.useState(0)
  const [goals, setGoals] = React.useState(0)
  const [streak, setStreak] = React.useState(0)
  const [missesLeft, setMissesLeft] = React.useState(MAX_MISSES)
  const [best, setBest] = React.useState<number>(readBest)

  const startGame = React.useCallback(
    (nextMode?: KickMode, nextTech?: ShotTechnique) => {
      const activeMode = nextMode ?? mode
      const activeTech = nextTech ?? technique
      const fresh = createInitialWorld(activeMode, activeTech)
      if (activeMode === "freekick") {
        fresh.wallX = Math.random() < 0.5 ? CANVAS_W / 2 - 48 : CANVAS_W / 2 + 12
      }
      worldRef.current = fresh
      statusRef.current = "playing"
      setStatus("playing")
      setScore(0)
      setGoals(0)
      setStreak(0)
      setMissesLeft(MAX_MISSES)
    },
    [mode, technique]
  )

  const handleModeSwitch = (nextMode: KickMode) => {
    setMode(nextMode)
    if (statusRef.current === "playing") {
      startGame(nextMode, technique)
    } else {
      worldRef.current = createInitialWorld(nextMode, technique)
    }
  }

  const handleTechniqueSwitch = React.useCallback((nextTech: ShotTechnique) => {
    setTechnique(nextTech)
    worldRef.current.technique = nextTech
  }, [])

  // Keyboard shortcuts 1-4 to switch shot technique fast
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "1") handleTechniqueSwitch("driven")
      else if (e.key === "2") handleTechniqueSwitch("finesse")
      else if (e.key === "3") handleTechniqueSwitch("dipping")
      else if (e.key === "4") handleTechniqueSwitch("panenka")
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [handleTechniqueSwitch])

  // Main animation loop
  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext("2d")
    if (!ctx) return undefined

    let rafId = 0

    const resetForNextKick = (w: PenaltyWorld) => {
      w.kicking = false
      w.kickT = 0
      w.resolved = false
      w.ballX = SPOT_X
      w.ballY = SPOT_Y
      w.ballScale = 1
      w.keeperX = CANVAS_W / 2
      w.keeperY = GOAL_BOTTOM - 28
      w.keeperTargetX = CANVAS_W / 2
      w.keeperTargetY = GOAL_BOTTOM - 28
      w.keeperDiveDir = 0
      w.keeperDiveT = 0
      w.wallJumpT = 0
      if (w.mode === "freekick") {
        w.wallX = Math.random() < 0.5 ? CANVAS_W / 2 - 54 : CANVAS_W / 2 + 10
      }
    }

    const step = () => {
      const w = worldRef.current

      if (w.netRipple > 0) {
        w.netRipple = Math.max(0, w.netRipple - 0.04)
      }

      if (w.banner) {
        w.banner =
          w.banner.ttl > 1 ? { ...w.banner, ttl: w.banner.ttl - 1 } : null
      }

      if (w.resetDelay > 0) {
        w.resetDelay -= 1
        if (w.resetDelay === 0 && statusRef.current === "playing") {
          resetForNextKick(w)
        }
      }

      if (w.kicking && !w.resolved) {
        const spec = TECHNIQUE_SPECS[w.technique]
        w.kickT = Math.min(1, w.kickT + spec.speed)
        const t = w.kickT
        // True low / mid / high trajectory + technique loft/dip
        const ctrlX = (w.startX + w.targetX) / 2 + w.curveX
        const heightOffset =
          w.shotHeightZone === "LOW" ? 18 : w.shotHeightZone === "MID" ? 0 : -18
        const ctrlY = Math.min(w.startY, w.targetY) - spec.arcLift + heightOffset
        const inv = 1 - t
        w.ballX =
          inv * inv * w.startX + 2 * inv * t * ctrlX + t * t * w.targetX
        w.ballY =
          inv * inv * w.startY + 2 * inv * t * ctrlY + t * t * w.targetY
        // Scale reflects loft peak on dipping & panenka chips
        const loftBoost =
          (w.technique === "panenka" || w.technique === "dipping" ? 0.22 : 0.06) *
          Math.sin(t * Math.PI)
        w.ballScale = 1 - t * 0.54 + loftBoost
        w.ballRot += 0.22 + Math.abs(w.curveX) * 0.004 + spec.speed * 4

        // Keeper dives in 2D (both X and Y, leaping upward for top-corner shots)
        // Driven rockets arrive faster than keeper dive; Panenka lets keeper commit early!
        const keeperReactRate =
          w.technique === "driven"
            ? 0.94
            : w.technique === "panenka"
              ? 1.55
              : 1.18
        w.keeperDiveT = Math.min(1, t * keeperReactRate)
        const ease = 1 - Math.pow(1 - w.keeperDiveT, 2)
        w.keeperX = CANVAS_W / 2 + (w.keeperTargetX - CANVAS_W / 2) * ease
        w.keeperY =
          GOAL_BOTTOM - 28 + (w.keeperTargetY - (GOAL_BOTTOM - 28)) * ease

        // Wall jumps midway in freekick mode
        if (w.mode === "freekick") {
          w.wallJumpT = Math.sin(Math.min(1, t * 1.4) * Math.PI)
          // Dipping & Panenka sail OVER the jumping wall; Driven/Finesse must bend around it
          const clearsWall =
            w.technique === "dipping" || w.technique === "panenka"
          if (!clearsWall && t >= 0.5 && t <= 0.62) {
            const wallCenterX = w.wallX + 24
            const wallTopY = 166 - w.wallJumpT * 18
            if (
              Math.abs(w.ballX - wallCenterX) < 30 &&
              w.ballY > wallTopY &&
              w.ballY < 224
            ) {
              w.resolved = true
              w.streak = 0
              w.missesLeft -= 1
              setStreak(0)
              setMissesLeft(w.missesLeft)
              w.banner = { text: "WALL BLOCK!", color: "#f97316", ttl: 42 }
              w.resetDelay = 42
              if (w.missesLeft <= 0) {
                statusRef.current = "gameover"
                setStatus("gameover")
              }
            }
          }
        }

        // Resolve shot at goal line
        if (!w.resolved && t >= 1) {
          w.resolved = true
          const hitCrossbar =
            w.targetX >= GOAL_LEFT &&
            w.targetX <= GOAL_RIGHT &&
            Math.abs(w.targetY - GOAL_TOP) <= 7
          const hitPost =
            w.targetY >= GOAL_TOP &&
            w.targetY <= GOAL_BOTTOM &&
            (Math.abs(w.targetX - GOAL_LEFT) <= 7 ||
              Math.abs(w.targetX - GOAL_RIGHT) <= 7)

          const insideGoal =
            !hitCrossbar &&
            !hitPost &&
            w.targetX > GOAL_LEFT + 7 &&
            w.targetX < GOAL_RIGHT - 7 &&
            w.targetY > GOAL_TOP + 7 &&
            w.targetY < GOAL_BOTTOM - 4

          // Realistic 2D diving glove hitbox (reaches top corners when keeper reads high!)
          const keeperReachX = w.keeperDiveDir === 0 ? 32 : 42
          const keeperReachY = 34
          const saved =
            Math.abs(w.targetX - w.keeperX) < keeperReachX &&
            Math.abs(w.targetY - w.keeperY) < keeperReachY

          if (hitCrossbar || hitPost) {
            w.streak = 0
            w.missesLeft -= 1
            setStreak(0)
            setMissesLeft(w.missesLeft)
            w.banner = {
              text: hitCrossbar ? "CROSSBAR!" : "POST!",
              color: "#f97316",
              ttl: 44,
            }
          } else if (!insideGoal) {
            w.streak = 0
            w.missesLeft -= 1
            setStreak(0)
            setMissesLeft(w.missesLeft)
            w.banner = { text: "OFF TARGET!", color: "#ef4444", ttl: 42 }
          } else if (saved) {
            w.streak = 0
            w.missesLeft -= 1
            setStreak(0)
            setMissesLeft(w.missesLeft)
            w.banner = { text: "GREAT SAVE!", color: "#ef4444", ttl: 42 }
          } else {
            // Goal! Check technique & corner bonuses
            const isTopCorner =
              w.targetY < GOAL_TOP + 40 &&
              (w.targetX < GOAL_LEFT + 68 || w.targetX > GOAL_RIGHT - 68)
            const isLowCorner =
              w.targetY > GOAL_BOTTOM - 34 &&
              (w.targetX < GOAL_LEFT + 68 || w.targetX > GOAL_RIGHT - 68)
            const modeBonus = w.mode === "freekick" ? 1 : 0
            const techBonus = TECHNIQUE_SPECS[w.technique].bonusPts
            const basePts = isTopCorner ? 3 : 2
            const pts = basePts + modeBonus + techBonus
            w.goals += 1
            w.streak += 1
            w.score += pts
            w.netRipple = 1
            setGoals(w.goals)
            setStreak(w.streak)
            setScore(w.score)
            setBest((prev) => {
              const next = Math.max(prev, w.score)
              if (next > prev) saveBest(next)
              return next
            })
            const label =
              w.technique === "panenka"
                ? `PANENKA! +${pts}`
                : w.technique === "dipping"
                  ? `DIPPING! +${pts}`
                  : isTopCorner
                    ? `TOP BINS! +${pts}`
                    : isLowCorner && w.technique === "driven"
                      ? `LOW ROCKET! +${pts}`
                      : `GOAL! +${pts}`
            w.banner = {
              text: label,
              color:
                isTopCorner || w.technique === "panenka"
                  ? "#fde047"
                  : "#10b981",
              ttl: 44,
            }
          }

          if (w.missesLeft <= 0) {
            statusRef.current = "gameover"
            setStatus("gameover")
          } else {
            w.resetDelay = 42
          }
        }
      }

      // --- DRAW STADIUM & PITCH ---
      const skyGrad = ctx.createLinearGradient(0, 0, 0, GOAL_BOTTOM)
      skyGrad.addColorStop(0, "#09090b")
      skyGrad.addColorStop(1, "#1e293b")
      ctx.fillStyle = skyGrad
      ctx.fillRect(0, 0, CANVAS_W, GOAL_BOTTOM)

      // Stadium floodlights
      ctx.fillStyle = "rgba(250, 250, 250, 0.08)"
      ctx.beginPath()
      ctx.arc(88, 28, 22, 0, Math.PI * 2)
      ctx.arc(432, 28, 22, 0, Math.PI * 2)
      ctx.fill()

      // Pitch grass stripes
      const pitchGrad = ctx.createLinearGradient(0, GOAL_BOTTOM, 0, CANVAS_H)
      pitchGrad.addColorStop(0, "#15803d")
      pitchGrad.addColorStop(1, "#166534")
      ctx.fillStyle = pitchGrad
      ctx.fillRect(0, GOAL_BOTTOM, CANVAS_W, CANVAS_H - GOAL_BOTTOM)

      ctx.fillStyle = "rgba(255,255,255,0.06)"
      for (let sy = GOAL_BOTTOM; sy < CANVAS_H; sy += 26) {
        ctx.fillRect(0, sy, CANVAS_W, 13)
      }

      // Penalty box lines & spot
      ctx.strokeStyle = "rgba(255,255,255,0.55)"
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(46, GOAL_BOTTOM)
      ctx.lineTo(CANVAS_W - 46, GOAL_BOTTOM)
      ctx.moveTo(70, GOAL_BOTTOM)
      ctx.lineTo(24, CANVAS_H)
      ctx.moveTo(CANVAS_W - 70, GOAL_BOTTOM)
      ctx.lineTo(CANVAS_W - 24, CANVAS_H)
      ctx.stroke()

      ctx.fillStyle = "rgba(255,255,255,0.8)"
      ctx.beginPath()
      ctx.arc(SPOT_X, SPOT_Y + 6, 3.5, 0, Math.PI * 2)
      ctx.fill()

      // Goal net
      const rippleOffset = Math.sin(w.netRipple * Math.PI * 3) * 4 * w.netRipple
      ctx.fillStyle = "rgba(9, 9, 11, 0.35)"
      ctx.fillRect(GOAL_LEFT, GOAL_TOP, GOAL_W, GOAL_H)
      ctx.strokeStyle = "rgba(255,255,255,0.2)"
      ctx.lineWidth = 1
      for (let nx = GOAL_LEFT + 15; nx < GOAL_RIGHT; nx += 15) {
        ctx.beginPath()
        ctx.moveTo(nx, GOAL_TOP)
        ctx.lineTo(nx + rippleOffset, GOAL_BOTTOM)
        ctx.stroke()
      }
      for (let ny = GOAL_TOP + 14; ny < GOAL_BOTTOM; ny += 14) {
        ctx.beginPath()
        ctx.moveTo(GOAL_LEFT, ny)
        ctx.lineTo(GOAL_RIGHT, ny + rippleOffset * 0.4)
        ctx.stroke()
      }

      // Goalposts & crossbar
      ctx.strokeStyle = "#fafafa"
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.moveTo(GOAL_LEFT, GOAL_BOTTOM)
      ctx.lineTo(GOAL_LEFT, GOAL_TOP)
      ctx.lineTo(GOAL_RIGHT, GOAL_TOP)
      ctx.lineTo(GOAL_RIGHT, GOAL_BOTTOM)
      ctx.stroke()

      // Goalkeeper (renders at live 2D diving position keeperX, keeperY)
      ctx.save()
      ctx.translate(w.keeperX, w.keeperY)
      if (w.keeperDiveDir !== 0 && w.keeperDiveT > 0.1) {
        const isHighDive = w.keeperTargetY < GOAL_TOP + 54
        const tilt = isHighDive ? 0.52 : 0.82
        ctx.rotate(w.keeperDiveDir * w.keeperDiveT * tilt)
      }
      // Jersey
      ctx.fillStyle = "#eab308"
      ctx.fillRect(-10, -14, 20, 26)
      // Arms outstretched
      ctx.strokeStyle = "#eab308"
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.moveTo(-24, -8)
      ctx.lineTo(24, -8)
      ctx.stroke()
      // Gloves
      ctx.fillStyle = "#10b981"
      ctx.beginPath()
      ctx.arc(-25, -8, 4.5, 0, Math.PI * 2)
      ctx.arc(25, -8, 4.5, 0, Math.PI * 2)
      ctx.fill()
      // Head
      ctx.fillStyle = "#fde68a"
      ctx.beginPath()
      ctx.arc(0, -21, 7, 0, Math.PI * 2)
      ctx.fill()
      // Shorts
      ctx.fillStyle = "#18181b"
      ctx.fillRect(-9, 12, 18, 10)
      ctx.restore()

      // Free Kick 3-player defensive wall
      if (w.mode === "freekick") {
        const jumpY = w.wallJumpT * 18
        for (let i = 0; i < 3; i++) {
          const px = w.wallX + i * 24
          const py = 198 - jumpY
          ctx.fillStyle = "#dc2626"
          ctx.fillRect(px - 8, py - 18, 16, 24)
          ctx.fillStyle = "#18181b"
          ctx.fillRect(px - 7, py + 6, 14, 10)
          ctx.fillStyle = "#fde68a"
          ctx.beginPath()
          ctx.arc(px, py - 24, 6, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Aim reticle + live LOW / MID / HIGH zone indicator when ready
      if (statusRef.current === "playing" && !w.kicking) {
        const zoneLabel =
          w.aimY < GOAL_TOP + 38
            ? "HIGH"
            : w.aimY > GOAL_BOTTOM - 36
              ? "LOW"
              : "MID"
        ctx.strokeStyle = "#10b981"
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.arc(w.aimX, w.aimY, 10, 0, Math.PI * 2)
        ctx.moveTo(w.aimX - 14, w.aimY)
        ctx.lineTo(w.aimX + 14, w.aimY)
        ctx.moveTo(w.aimX, w.aimY - 14)
        ctx.lineTo(w.aimX, w.aimY + 14)
        ctx.stroke()

        ctx.font = "bold 9px monospace"
        ctx.textAlign = "left"
        ctx.fillStyle = "#10b981"
        ctx.fillText(zoneLabel, w.aimX + 14, w.aimY + 3)

        // Curve & arc preview line when dragging
        if (w.isDraggingCurve) {
          const spec = TECHNIQUE_SPECS[w.technique]
          const previewCurve = Math.max(
            -110,
            Math.min(110, (w.dragCurX - w.dragOriginX) * spec.curveMult)
          )
          ctx.strokeStyle = "rgba(16, 185, 129, 0.65)"
          ctx.setLineDash([4, 4])
          ctx.beginPath()
          ctx.moveTo(SPOT_X, SPOT_Y)
          ctx.quadraticCurveTo(
            (SPOT_X + w.aimX) / 2 + previewCurve,
            Math.min(SPOT_Y, w.aimY) - spec.arcLift,
            w.aimX,
            w.aimY
          )
          ctx.stroke()
          ctx.setLineDash([])
        }
      }

      // Draw Football
      const r = 13 * w.ballScale
      ctx.save()
      ctx.translate(w.ballX, w.ballY)
      ctx.rotate(w.ballRot)
      ctx.fillStyle = "#fafafa"
      ctx.beginPath()
      ctx.arc(0, 0, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = "#18181b"
      ctx.lineWidth = 1.4
      ctx.stroke()
      // Center pentagon
      ctx.fillStyle = "#18181b"
      ctx.beginPath()
      ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // Result banner
      if (w.banner) {
        ctx.font = "bold 18px monospace"
        ctx.textAlign = "center"
        ctx.fillStyle = w.banner.color
        ctx.fillText(w.banner.text, CANVAS_W / 2, 34)
      }

      rafId = window.requestAnimationFrame(step)
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: SPOT_X, y: GOAL_TOP + 45 }
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_H,
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const w = worldRef.current
    const pt = getCanvasPoint(e)
    if (w.isDraggingCurve) {
      w.dragCurX = pt.x
      return
    }
    if (!w.kicking) {
      w.aimX = Math.max(GOAL_LEFT - 16, Math.min(GOAL_RIGHT + 16, pt.x))
      w.aimY = Math.max(GOAL_TOP - 14, Math.min(GOAL_BOTTOM + 6, pt.y))
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (statusRef.current !== "playing") return
    const w = worldRef.current
    if (w.kicking || w.resetDelay > 0) return
    const pt = getCanvasPoint(e)
    w.aimX = Math.max(GOAL_LEFT - 16, Math.min(GOAL_RIGHT + 16, pt.x))
    w.aimY = Math.max(GOAL_TOP - 14, Math.min(GOAL_BOTTOM + 6, pt.y))
    w.isDraggingCurve = true
    w.dragOriginX = pt.x
    w.dragCurX = pt.x
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerUp = () => {
    const w = worldRef.current
    if (!w.isDraggingCurve || w.kicking) return
    w.isDraggingCurve = false
    const spec = TECHNIQUE_SPECS[w.technique]
    const curve = Math.max(
      -110,
      Math.min(110, (w.dragCurX - w.dragOriginX) * spec.curveMult)
    )

    // Determine LOW / MID / HIGH shot zone & realistic technique dispersion
    const heightZone: "LOW" | "MID" | "HIGH" =
      w.aimY < GOAL_TOP + 38
        ? "HIGH"
        : w.aimY > GOAL_BOTTOM - 36
          ? "LOW"
          : "MID"
    w.shotHeightZone = heightZone
    const highExtraSpread = heightZone === "HIGH" ? 5 : 0
    const totalSpread = spec.spread + highExtraSpread
    const finalTargetX = w.aimX + (Math.random() - 0.5) * totalSpread
    const finalTargetY = w.aimY + (Math.random() - 0.5) * totalSpread

    w.startX = SPOT_X
    w.startY = SPOT_Y
    w.targetX = finalTargetX
    w.targetY = finalTargetY
    w.curveX = curve
    w.kickT = 0
    w.resolved = false
    w.kicking = true

    // Track player habits so spamming Top Bins or the same corner gets punished
    const shotZone: "left" | "center" | "right" =
      finalTargetX < CANVAS_W / 2 - 42
        ? "left"
        : finalTargetX > CANVAS_W / 2 + 42
          ? "right"
          : "center"
    const shotHigh = finalTargetY < GOAL_TOP + 52

    if (w.lastShotZone === shotZone) {
      w.repeatZoneCount += 1
    } else {
      w.lastShotZone = shotZone
      w.repeatZoneCount = 1
    }
    if (w.lastShotHigh && shotHigh) {
      w.repeatHighCount += 1
    } else {
      w.lastShotHigh = shotHigh
      w.repeatHighCount = shotHigh ? 1 : 0
    }

    // Smart goalkeeper AI: scales with streak + anticipates repeated corners/high shots
    const baseRead = 0.36 + Math.min(0.24, w.streak * 0.04)
    const spamPenalty =
      (w.repeatZoneCount >= 2 ? 0.22 : 0) + (w.repeatHighCount >= 2 ? 0.2 : 0)
    const readChance = Math.min(0.78, baseRead + spamPenalty)

    if (Math.random() < readChance) {
      // Keeper reads the shot and dives toward the exact target (including top bins!)
      w.keeperTargetX = Math.max(
        GOAL_LEFT + 28,
        Math.min(GOAL_RIGHT - 28, finalTargetX + (Math.random() - 0.5) * 26)
      )
      w.keeperTargetY = Math.max(
        GOAL_TOP + 22,
        Math.min(GOAL_BOTTOM - 24, finalTargetY + (Math.random() - 0.5) * 20)
      )
    } else {
      // Keeper guesses a zone & height independently
      const lanes = [GOAL_LEFT + 44, CANVAS_W / 2, GOAL_RIGHT - 44]
      w.keeperTargetX = lanes[Math.floor(Math.random() * lanes.length)]
      const heights = [GOAL_TOP + 30, GOAL_TOP + 62, GOAL_BOTTOM - 26]
      w.keeperTargetY = heights[Math.floor(Math.random() * heights.length)]
    }
    w.keeperDiveDir =
      w.keeperTargetX < CANVAS_W / 2 - 20
        ? -1
        : w.keeperTargetX > CANVAS_W / 2 + 20
          ? 1
          : 0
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
            {locale === "en" ? "Goals" : "Gol"}: {goals}
          </Badge>
          {streak >= 2 && (
            <Badge variant="outline" className="font-mono text-brand tabular-nums">
              {streak}🔥
            </Badge>
          )}
          <Badge variant="outline" className="font-mono tabular-nums">
            {locale === "en" ? "Lives" : "Sisa"}: {"⚽".repeat(Math.max(0, missesLeft))}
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

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[10px] text-muted-foreground">
            {locale === "en" ? "Technique:" : "Teknik:"}
          </span>
          {(
            [
              {
                id: "driven",
                key: "1",
                en: "Driven (Low)",
                idLabel: "Keras (Bawah)",
              },
              {
                id: "finesse",
                key: "2",
                en: "Finesse (Curve)",
                idLabel: "Lengkung (Finesse)",
              },
              {
                id: "dipping",
                key: "3",
                en: "Dipping (Top-Spin)",
                idLabel: "Menukik (Dip)",
              },
              {
                id: "panenka",
                key: "4",
                en: "Panenka (Chip)",
                idLabel: "Panenka (Chip)",
              },
            ] as const
          ).map((tech) => (
            <button
              key={tech.id}
              type="button"
              onClick={() => handleTechniqueSwitch(tech.id)}
              className={
                technique === tech.id
                  ? "inline-flex items-center gap-1 rounded-md border border-brand-border bg-brand-soft px-2 py-0.5 font-medium text-brand"
                  : "inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-0.5 text-muted-foreground transition-colors hover:text-foreground"
              }
            >
              <span className="font-mono text-[10px] opacity-70">
                {tech.key}
              </span>
              <span>{locale === "en" ? tech.en : tech.idLabel}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg border bg-background">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="block h-auto w-full cursor-crosshair touch-none"
        />

        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-background/80 p-4 text-center backdrop-blur-[2px]">
            <p className="text-sm font-semibold text-foreground">
              {status === "gameover"
                ? locale === "en"
                  ? `Full Time! ${goals} Goals · Score: ${score}`
                  : `Selesai! ${goals} Gol · Skor: ${score}`
                : mode === "freekick"
                  ? locale === "en"
                    ? "Free Kick: Aim & drag sideways to bend around the wall!"
                    : "Tendangan Bebas: Bidik & geser samping untuk melengkungkan bola!"
                  : locale === "en"
                    ? "Penalty: Click a corner to shoot (drag sideways for curve)!"
                    : "Penalti: Klik sudut gawang untuk menendang (geser samping untuk efek lengkung)!"}
            </p>
            <p className="max-w-xs text-xs text-muted-foreground">
              {locale === "en"
                ? "Top corner = +3 pts · Normal goal = +2 pts · Free Kick adds +1 bonus. 3 misses ends the round."
                : "Pojok atas = +3 poin · Gol biasa = +2 poin · Tendangan bebas bonus +1. 3 kali gagal selesai."}
            </p>
            <Button size="sm" onClick={() => startGame()}>
              <PlayIcon data-icon="inline-start" />
              {status === "gameover"
                ? locale === "en"
                  ? "Play Again"
                  : "Main Lagi"
                : locale === "en"
                  ? "Kick Off"
                  : "Mulai Tendang"}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
