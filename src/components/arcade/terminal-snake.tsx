import * as React from "react"
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  PlayIcon,
  RotateCcwIcon,
} from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

interface Point {
  x: number
  y: number
}

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT"
type GameStatus = "idle" | "playing" | "gameover"

const GRID_SIZE = 14
const TICK_MS = 125
const HIGH_SCORE_KEY = "ed_snake_best"

const INITIAL_SNAKE: Point[] = [
  { x: 6, y: 7 },
  { x: 5, y: 7 },
  { x: 4, y: 7 },
]

const OPPOSITE: Record<Direction, Direction> = {
  UP: "DOWN",
  DOWN: "UP",
  LEFT: "RIGHT",
  RIGHT: "LEFT",
}

function spawnFood(occupied: Point[]): Point {
  const occupiedSet = new Set(occupied.map((pt) => `${pt.x},${pt.y}`))
  const openCells: Point[] = []

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      if (!occupiedSet.has(`${x},${y}`)) {
        openCells.push({ x, y })
      }
    }
  }

  if (openCells.length === 0) {
    return { x: 0, y: 0 }
  }
  return openCells[Math.floor(Math.random() * openCells.length)]
}

function readBestScore(): number {
  try {
    const raw = window.localStorage.getItem(HIGH_SCORE_KEY)
    const parsed = raw ? Number.parseInt(raw, 10) : 0
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  } catch {
    return 0
  }
}

export function TerminalSnake() {
  const { locale } = useLanguage()
  const [snake, setSnake] = React.useState<Point[]>(INITIAL_SNAKE)
  const [food, setFood] = React.useState<Point>({ x: 10, y: 7 })
  const [status, setStatus] = React.useState<GameStatus>("idle")
  const [score, setScore] = React.useState(0)
  const [best, setBest] = React.useState<number>(readBestScore)

  const directionRef = React.useRef<Direction>("RIGHT")
  const queuedDirectionRef = React.useRef<Direction>("RIGHT")

  const queueDirection = React.useCallback((next: Direction) => {
    if (OPPOSITE[directionRef.current] !== next) {
      queuedDirectionRef.current = next
    }
  }, [])

  const startGame = React.useCallback(() => {
    directionRef.current = "RIGHT"
    queuedDirectionRef.current = "RIGHT"
    setSnake(INITIAL_SNAKE)
    setFood(spawnFood(INITIAL_SNAKE))
    setScore(0)
    setStatus("playing")
  }, [])

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const keyMap: Record<string, Direction | undefined> = {
        ArrowUp: "UP",
        w: "UP",
        W: "UP",
        ArrowDown: "DOWN",
        s: "DOWN",
        S: "DOWN",
        ArrowLeft: "LEFT",
        a: "LEFT",
        A: "LEFT",
        ArrowRight: "RIGHT",
        d: "RIGHT",
        D: "RIGHT",
      }

      const mapped = keyMap[event.key]
      if (!mapped) {
        return
      }
      event.preventDefault()
      event.stopPropagation()

      if (status === "idle") {
        startGame()
      }
      queueDirection(mapped)
    }

    window.addEventListener("keydown", handleKeyDown, { capture: true })
    return () =>
      window.removeEventListener("keydown", handleKeyDown, { capture: true })
  }, [status, startGame, queueDirection])

  React.useEffect(() => {
    if (status !== "playing") {
      return undefined
    }

    const intervalId = window.setInterval(() => {
      const nextDirection = queuedDirectionRef.current
      directionRef.current = nextDirection

      setSnake((current) => {
        const head = current[0]
        const rawX =
          head.x +
          (nextDirection === "RIGHT" ? 1 : nextDirection === "LEFT" ? -1 : 0)
        const rawY =
          head.y +
          (nextDirection === "DOWN" ? 1 : nextDirection === "UP" ? -1 : 0)
        const nextHead: Point = {
          x: (rawX + GRID_SIZE) % GRID_SIZE,
          y: (rawY + GRID_SIZE) % GRID_SIZE,
        }

        const ateFood = nextHead.x === food.x && nextHead.y === food.y
        const bodyToCheck = ateFood ? current : current.slice(0, -1)
        const hitSelf = bodyToCheck.some(
          (segment) => segment.x === nextHead.x && segment.y === nextHead.y
        )

        if (hitSelf) {
          setStatus("gameover")
          return current
        }

        const nextSnake = ateFood
          ? [nextHead, ...current]
          : [nextHead, ...current.slice(0, -1)]

        if (ateFood) {
          setScore((prev) => {
            const updated = prev + 1
            if (updated > best) {
              setBest(updated)
              try {
                window.localStorage.setItem(HIGH_SCORE_KEY, String(updated))
              } catch {
                // Ignore storage quota errors
              }
            }
            return updated
          })
          setFood(spawnFood(nextSnake))
        }

        return nextSnake
      })
    }, TICK_MS)

    return () => window.clearInterval(intervalId)
  }, [status, food, best])

  const snakeMap = React.useMemo(() => {
    const map = new Map<string, number>()
    snake.forEach((pt, idx) => map.set(`${pt.x},${pt.y}`, idx))
    return map
  }, [snake])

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
          <span className="hidden text-xs text-muted-foreground sm:inline">
            {locale === "en" ? "Wrap-around walls" : "Tembus tembok"}
          </span>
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

      <div className="relative mx-auto aspect-square w-full max-w-[308px] overflow-hidden rounded-lg border bg-background p-1.5">
        <div
          className="grid size-full gap-0.5"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
            const x = index % GRID_SIZE
            const y = Math.floor(index / GRID_SIZE)
            const key = `${x},${y}`
            const segIdx = snakeMap.get(key)
            const isFood = food.x === x && food.y === y

            return (
              <div
                key={key}
                className={cn(
                  "rounded-[2px] transition-colors duration-75",
                  segIdx === 0 && "bg-brand",
                  segIdx !== undefined && segIdx > 0 && "bg-brand/60",
                  isFood && "bg-foreground",
                  segIdx === undefined && !isFood && "bg-muted/35"
                )}
              />
            )
          })}
        </div>

        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/80 backdrop-blur-[2px]">
            <span className="font-mono text-sm font-semibold text-foreground">
              {status === "gameover"
                ? locale === "en"
                  ? `Game Over · Score ${score}`
                  : `Selesai · Skor ${score}`
                : locale === "en"
                  ? "Use Arrow Keys or WASD"
                  : "Gunakan Tombol Panah / WASD"}
            </span>
            <Button size="sm" onClick={startGame}>
              <PlayIcon data-icon="inline-start" />
              {status === "gameover"
                ? locale === "en"
                  ? "Play Again"
                  : "Main Lagi"
                : locale === "en"
                  ? "Play Snake"
                  : "Mulai Snake"}
            </Button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-1.5 sm:hidden">
        <Button
          variant="outline"
          size="icon-sm"
          onClick={() => queueDirection("LEFT")}
          aria-label="Left"
        >
          <ArrowLeftIcon />
        </Button>
        <div className="flex flex-col gap-1.5">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => queueDirection("UP")}
            aria-label="Up"
          >
            <ArrowUpIcon />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => queueDirection("DOWN")}
            aria-label="Down"
          >
            <ArrowDownIcon />
          </Button>
        </div>
        <Button
          variant="outline"
          size="icon-sm"
          onClick={() => queueDirection("RIGHT")}
          aria-label="Right"
        >
          <ArrowRightIcon />
        </Button>
      </div>
    </div>
  )
}
