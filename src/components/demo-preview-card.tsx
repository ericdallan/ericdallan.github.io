import { cn } from "cn"

interface DemoPreviewCardProps {
  demoId: string
  urlLabel: string
  className?: string
}

function BrowserChrome({
  urlLabel,
  children,
}: {
  urlLabel: string
  children: React.ReactNode
}) {
  return (
    <div className="flex aspect-video w-full flex-col overflow-hidden rounded-lg border border-border bg-background shadow-xs">
      <div className="flex h-5 shrink-0 items-center justify-between gap-2 border-b border-border/80 bg-muted/50 px-2">
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="size-1.5 rounded-full bg-muted-foreground/40" />
          <span className="size-1.5 rounded-full bg-muted-foreground/40" />
          <span className="size-1.5 rounded-full bg-muted-foreground/40" />
        </div>
        <span className="truncate font-mono text-[9px] text-muted-foreground">
          {urlLabel}
        </span>
        <span className="size-1.5 shrink-0 rounded-full bg-status-live" />
      </div>
      <div className="relative flex-1 overflow-hidden p-2">{children}</div>
    </div>
  )
}

function MerchStudioVisual() {
  return (
    <div className="grid size-full grid-cols-12 gap-1.5">
      {/* Mini Garment Silhouette + Print Zone + 360° 3D Badge */}
      <div className="relative col-span-8 flex items-center justify-center overflow-hidden rounded border border-brand-border/70 bg-muted/35 p-1">
        <svg
          viewBox="0 0 160 100"
          className="size-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Tee silhouette */}
          <path
            d="M56 14 C64 22, 96 22, 104 14 L132 28 L122 48 L108 42 L108 88 L52 88 L52 42 L38 48 L28 28 Z"
            className="fill-card stroke-brand/80"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Dashed print zone */}
          <rect
            x="64"
            y="32"
            width="32"
            height="36"
            rx="2"
            className="fill-brand/15 stroke-brand"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          {/* Curved arch graphic inside print zone */}
          <path
            d="M69 47 Q80 38 91 47"
            className="stroke-brand"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="80" cy="56" r="4.5" className="fill-brand/70" />
        </svg>
        <span className="absolute top-1 left-1 rounded bg-background/90 px-1 py-0.5 font-mono text-[7px] font-semibold text-brand">
          360° 3D
        </span>
        <span className="absolute right-1 bottom-1 rounded bg-background/90 px-1 py-0.5 font-mono text-[7px] font-medium text-foreground">
          300 DPI ✓
        </span>
      </div>

      {/* Studio KPI Tiles */}
      <div className="col-span-4 flex flex-col justify-between gap-1">
        <div className="rounded border border-brand-border/60 bg-brand-soft/40 px-1.5 py-1">
          <div className="font-mono text-[7px] text-brand">ENGINE</div>
          <div className="font-mono text-[8.5px] font-bold text-foreground">
            Three·Fabric
          </div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">GARMENTS</div>
          <div className="font-mono text-[9px] font-semibold text-foreground">
            6 + Try-On
          </div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">EXPORT</div>
          <div className="font-mono text-[8.5px] font-semibold text-brand">
            3× PNG · SVG
          </div>
        </div>
      </div>
    </div>
  )
}

function SmartPosHybridVisual() {
  return (
    <div className="grid size-full grid-cols-12 gap-1.5">
      <div className="col-span-7 flex flex-col justify-between gap-1 rounded border border-border/80 bg-card p-1.5">
        <div className="flex items-center justify-between font-mono text-[7px] text-muted-foreground">
          <span>HYBRID INVOICE</span>
          <span className="text-brand">2-IN-1</span>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between font-mono text-[8px]">
            <span className="truncate text-foreground">Retail · Beras 5kg</span>
            <span className="text-brand">+Profit</span>
          </div>
          <div className="flex justify-between font-mono text-[8px]">
            <span className="truncate text-foreground">PPOB · BRILink</span>
            <span className="text-brand">+Admin Fee</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-border/70 pt-1 font-mono text-[8px] font-bold">
          <span>NET PROFIT</span>
          <span className="text-brand">SYNCED ✓</span>
        </div>
      </div>
      <div className="col-span-5 flex flex-col justify-between gap-1">
        <div className="rounded border border-brand-border/70 bg-brand-soft/45 px-1.5 py-1">
          <div className="font-mono text-[7px] text-brand">DEPOSITS</div>
          <div className="font-mono text-[9px] font-bold text-foreground">
            Auto Cut
          </div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">ALERTS</div>
          <div className="font-mono text-[9px] font-semibold text-foreground">
            Auto Email
          </div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">ROLES</div>
          <div className="font-mono text-[8px] font-semibold text-muted-foreground">
            Owner·Kasir
          </div>
        </div>
      </div>
    </div>
  )
}

function FamilyFinanceVisual() {
  const months = [38, 56, 48, 72, 64, 86]
  return (
    <div className="grid size-full grid-cols-12 gap-1.5">
      <div className="col-span-8 flex flex-col justify-between gap-1.5">
        <div className="flex items-center justify-between rounded border border-brand-border/70 bg-brand-soft/45 px-1.5 py-1 font-mono text-[8px]">
          <span className="font-semibold text-foreground">APPROVAL FLOW</span>
          <span className="font-bold text-brand">LOCKED ✓</span>
        </div>
        <div className="flex flex-1 items-end gap-1 rounded border border-border/80 bg-muted/25 px-1.5 pt-2 pb-1">
          {months.map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center">
              <div
                style={{ height: `${h}%` }}
                className={cn(
                  "w-full rounded-t-xs",
                  i === months.length - 1 ? "bg-brand" : "bg-brand/45"
                )}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="col-span-4 flex flex-col justify-between gap-1">
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">EXPORT</div>
          <div className="font-mono text-[9px] font-bold text-foreground">
            Excel Pivot
          </div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">RECEIPTS</div>
          <div className="font-mono text-[9px] font-semibold text-brand">
            Private Disk
          </div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">PHPUNIT</div>
          <div className="font-mono text-[9px] font-semibold text-foreground">
            18 Passed
          </div>
        </div>
      </div>
    </div>
  )
}

function JmrbCorridorVisual() {
  return (
    <div className="grid size-full grid-cols-12 gap-1.5">
      {/* Mini Tol Purbaleunyi OSRM Corridor Map */}
      <div className="relative col-span-8 overflow-hidden rounded border border-brand-border/70 bg-muted/35 p-1">
        <svg
          viewBox="0 0 160 100"
          className="size-full"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M14 84 C 42 74, 52 50, 82 44 C 108 38, 124 22, 148 16"
            className="stroke-brand/35"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M14 84 C 42 74, 52 50, 82 44 C 108 38, 124 22, 148 16"
            className="stroke-brand"
            strokeWidth="2"
            strokeDasharray="4 3"
            strokeLinecap="round"
          />
          <circle cx="34" cy="72" r="4" className="fill-brand" />
          <circle cx="82" cy="44" r="4.5" className="fill-foreground stroke-brand" strokeWidth="1.5" />
          <circle cx="130" cy="23" r="4" className="fill-brand" />
        </svg>
        <span className="absolute top-1 left-1 rounded bg-background/90 px-1 py-0.5 font-mono text-[7px] font-semibold text-brand">
          40m OK
        </span>
        <span className="absolute right-1 bottom-1 rounded bg-background/90 px-1 py-0.5 font-mono text-[7px] font-medium text-foreground">
          Tol Purbaleunyi · 88.5 km
        </span>
      </div>

      {/* Corridor KPI Tiles */}
      <div className="col-span-4 flex flex-col justify-between gap-1">
        <div className="rounded border border-brand-border/60 bg-brand-soft/40 px-1.5 py-1">
          <div className="font-mono text-[7px] text-brand">STACK</div>
          <div className="font-mono text-[9px] font-bold text-foreground">
            Laravel 13
          </div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">ZONES</div>
          <div className="font-mono text-[9px] font-semibold text-foreground">
            Zone I–III
          </div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">CLOUD DB</div>
          <div className="font-mono text-[9px] font-semibold text-brand">
            Neon PG
          </div>
        </div>
      </div>
    </div>
  )
}

function FootballnesiaVisual() {
  const players = [
    { x: 14, y: 50, n: "1" },
    { x: 30, y: 18, n: "2" },
    { x: 30, y: 40, n: "4" },
    { x: 30, y: 60, n: "5" },
    { x: 30, y: 82, n: "3" },
    { x: 50, y: 35, n: "6" },
    { x: 50, y: 65, n: "8" },
    { x: 68, y: 22, n: "7" },
    { x: 68, y: 50, n: "10" },
    { x: 68, y: 78, n: "11" },
    { x: 86, y: 50, n: "9" },
  ]

  return (
    <div className="grid size-full grid-cols-12 gap-1.5">
      {/* Mini Visual Starting XI Pitch */}
      <div className="relative col-span-8 overflow-hidden rounded border border-brand-border/70 bg-brand-soft/45">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full text-brand/30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          aria-hidden="true"
        >
          <line x1="50" y1="0" x2="50" y2="100" />
          <circle cx="50" cy="50" r="14" />
          <rect x="0" y="25" width="14" height="50" />
          <rect x="86" y="25" width="14" height="50" />
        </svg>
        {players.map((p) => (
          <span
            key={p.n}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            className="absolute flex size-3.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand bg-background font-mono text-[7px] font-bold text-brand"
          >
            {p.n}
          </span>
        ))}
        <span className="absolute right-1 bottom-1 rounded bg-background/85 px-1 py-0.5 font-mono text-[7px] font-semibold text-brand">
          4-2-3-1 XI
        </span>
      </div>

      {/* Mini Stats Column */}
      <div className="col-span-4 flex flex-col justify-between gap-1">
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[8px] text-muted-foreground">PLAYERS</div>
          <div className="font-mono text-[11px] font-bold text-foreground tabular-nums">
            3,055
          </div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[8px] text-muted-foreground">FIXTURES</div>
          <div className="font-mono text-[11px] font-bold text-brand tabular-nums">
            1,077
          </div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[8px] text-muted-foreground">LEAGUES</div>
          <div className="font-mono text-[10px] font-semibold text-foreground tabular-nums">
            5 · 96 Clubs
          </div>
        </div>
      </div>
    </div>
  )
}

function SibkatVisual() {
  return (
    <div className="grid size-full grid-cols-12 gap-1.5">
      {/* Mini 32-District GeoJSON Choropleth */}
      <div className="relative col-span-8 overflow-hidden rounded border border-border/80 bg-muted/35 p-1">
        <svg
          viewBox="0 0 160 100"
          className="size-full"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="18,18 58,12 68,42 30,48"
            className="fill-brand/35 stroke-brand/70"
            strokeWidth="1"
          />
          <polygon
            points="58,12 104,16 112,46 68,42"
            className="fill-brand/60 stroke-brand"
            strokeWidth="1"
          />
          <polygon
            points="104,16 144,26 136,58 112,46"
            className="fill-brand/20 stroke-brand/60"
            strokeWidth="1"
          />
          <polygon
            points="30,48 68,42 78,82 36,84"
            className="fill-brand/45 stroke-brand/80"
            strokeWidth="1"
          />
          <polygon
            points="68,42 112,46 122,86 78,82"
            className="fill-brand/75 stroke-brand"
            strokeWidth="1"
          />
          <circle cx="88" cy="30" r="3" className="fill-foreground" />
          <circle cx="96" cy="64" r="3" className="fill-foreground" />
          <circle cx="52" cy="64" r="2.5" className="fill-foreground/80" />
        </svg>
        <span className="absolute right-1 bottom-1 rounded bg-background/90 px-1 py-0.5 font-mono text-[7px] font-medium text-brand">
          GeoJSON · 32 Kec.
        </span>
      </div>

      {/* Drill-down summary */}
      <div className="col-span-4 flex flex-col justify-between gap-1">
        <div className="rounded border border-brand-border/60 bg-brand-soft/40 px-1.5 py-1">
          <div className="font-mono text-[7px] text-brand">DRILL-DOWN</div>
          <div className="font-mono text-[9px] font-semibold text-foreground">
            3 Levels
          </div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">VILLAGES</div>
          <div className="font-mono text-[10px] font-bold text-foreground tabular-nums">
            354+
          </div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">MODE</div>
          <div className="font-mono text-[9px] font-medium text-muted-foreground">
            Dummy Data
          </div>
        </div>
      </div>
    </div>
  )
}

function AccountingVisual() {
  const bars = [42, 68, 54, 84, 72, 92]
  return (
    <div className="flex size-full flex-col justify-between gap-1.5">
      <div className="grid grid-cols-3 gap-1">
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">REVENUE</div>
          <div className="font-mono text-[9px] font-bold text-brand">+24.8%</div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">LEDGER</div>
          <div className="font-mono text-[9px] font-semibold text-foreground">DR = CR</div>
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1">
          <div className="font-mono text-[7px] text-muted-foreground">STOCK</div>
          <div className="font-mono text-[9px] font-semibold text-foreground">WAC</div>
        </div>
      </div>

      <div className="flex flex-1 items-end gap-1.5 rounded border border-border/70 bg-muted/25 px-2 pt-2 pb-1">
        {bars.map((h, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-0.5">
            <div
              style={{ height: `${h}%` }}
              className={cn(
                "w-full rounded-t-xs",
                i === bars.length - 1 ? "bg-brand" : "bg-brand/45"
              )}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function PosVisual() {
  return (
    <div className="grid size-full grid-cols-12 gap-1.5">
      <div className="col-span-7 flex flex-col justify-between gap-1 rounded border border-border/80 bg-card p-1.5">
        <div className="flex items-center justify-between font-mono text-[8px] text-muted-foreground">
          <span>CART · 3 ITEMS</span>
          <span className="text-brand">EAN-13</span>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between font-mono text-[8px]">
            <span className="truncate text-foreground">SKU-1042</span>
            <span className="text-muted-foreground">2×</span>
          </div>
          <div className="flex justify-between font-mono text-[8px]">
            <span className="truncate text-foreground">SKU-2088</span>
            <span className="text-muted-foreground">1×</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-border/70 pt-1 font-mono text-[9px] font-bold">
          <span>TOTAL</span>
          <span className="text-brand">PAID</span>
        </div>
      </div>
      <div className="col-span-5 flex flex-col justify-between gap-1">
        <div className="rounded border border-brand-border/70 bg-brand-soft/45 px-1.5 py-1 text-center font-mono text-[8px] font-semibold text-brand">
          QRIS · CASH
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1 text-center font-mono text-[8px] text-muted-foreground">
          AUTO STOCK
        </div>
        <div className="rounded border border-border/80 bg-card px-1.5 py-1 text-center font-mono text-[8px] text-muted-foreground">
          MULTI-WH
        </div>
      </div>
    </div>
  )
}

function FullSuiteVisual() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 rounded border border-border/70 bg-muted/20 p-2">
      <div className="flex w-full items-center justify-between gap-1.5">
        <div className="flex-1 rounded border border-border bg-card px-2 py-1.5 text-center">
          <div className="font-mono text-[9px] font-bold text-foreground">inni POS</div>
          <div className="font-mono text-[7px] text-muted-foreground">Cashier</div>
        </div>
        <div className="flex flex-col items-center gap-0.5 font-mono text-[8px] font-bold text-brand">
          <span>⇄</span>
          <span className="text-[7px]">LOCK</span>
        </div>
        <div className="flex-1 rounded border border-brand-border bg-brand-soft/45 px-2 py-1.5 text-center">
          <div className="font-mono text-[9px] font-bold text-brand">Akun Digi</div>
          <div className="font-mono text-[7px] text-muted-foreground">Journals</div>
        </div>
      </div>
      <div className="flex w-full items-center justify-center gap-1.5 font-mono text-[8px] text-muted-foreground">
        <span className="rounded border border-border/70 bg-card px-1.5 py-0.5">
          DB Backup
        </span>
        <span className="rounded border border-border/70 bg-card px-1.5 py-0.5">
          Offline Desktop
        </span>
      </div>
    </div>
  )
}

export function DemoPreviewCard({
  demoId,
  urlLabel,
  className,
}: DemoPreviewCardProps) {
  return (
    <div className={cn("w-full shrink-0 md:w-56 lg:w-64", className)}>
      <BrowserChrome urlLabel={urlLabel}>
        {demoId === "merch-studio" ? (
          <MerchStudioVisual />
        ) : demoId === "smartpos-hybrid" ? (
          <SmartPosHybridVisual />
        ) : demoId === "sistem-keuangan-keluarga" ? (
          <FamilyFinanceVisual />
        ) : demoId === "website-iklan-jmrb" ? (
          <JmrbCorridorVisual />
        ) : demoId === "footballnesia" ? (
          <FootballnesiaVisual />
        ) : demoId === "sibkat-cianjur" ? (
          <SibkatVisual />
        ) : demoId === "akun-digi" ? (
          <AccountingVisual />
        ) : demoId === "inni-pos" ? (
          <PosVisual />
        ) : (
          <FullSuiteVisual />
        )}
      </BrowserChrome>
    </div>
  )
}
