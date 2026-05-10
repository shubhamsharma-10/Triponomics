import { Logo } from "@/components/shared/Logo"

const STATS = [
  { value: "$4.2M", label: "TRACKED SPEND", accent: true },
  { value: "4,710", label: "TRIPS LOGGED",  accent: false },
  { value: "92%",   label: "POLICY SCORE",  accent: false },
] as const

const CHART_LINE = "M0,62 C40,58 60,52 100,44 C130,38 150,40 190,32 C220,26 250,18 280,12 C295,9 308,7 320,5"
const CHART_AREA = `${CHART_LINE} L320,70 L0,70 Z`

const X_LABELS: [number, string][] = [
  [20,  "BOM-DEL"],
  [90,  "BOM-HYD"],
  [162, "DEL-BOM"],
  [222, "BOM-CCU"],
  [283, "MMA-BOM"],
]

export function BrandPanel() {
  return (
    <div className="flex flex-col h-full min-h-screen">

      {/* Logo */}
      <div className="px-10 pt-10 pb-2">
        <Logo variant="white" />
      </div>

      {/* Headline + dashboard mockup */}
      <div className="flex-1 flex flex-col justify-center px-10 py-6">
        <h1 className="text-3xl xl:text-4xl font-bold font-display text-white leading-tight mb-1">
          Travel smarter.
        </h1>
        <h1 className="text-3xl xl:text-4xl font-bold font-display text-parrot leading-tight mb-4">
          Spend wiser.
        </h1>
        <p className="text-sm leading-relaxed mb-8 text-white/55">
          Enterprise travel analytics — every flight, hotel, and dollar,
          <br className="hidden xl:block" />
          {" "}turned into decisions that move your business forward.
        </p>

        {/* Glassmorphism mockup card */}
        <div className="rounded-2xl p-5 bg-white/7 border border-white/11">

          {/* Metric chips */}
          <div className="flex gap-3 mb-4">
            <div className="flex gap-3 flex-1 min-w-0">
              <MetricChip label="Air Spend" value="$4.2M" />
              <MetricChip label="Trips"     value="4,710" />
            </div>

            {/* Right chips */}
            <div className="flex flex-col gap-2 shrink-0">
              {/* Policy score */}
              <div className="rounded-xl px-3 py-2 bg-parrot">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-forest/15 flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M22 12h-4l-3 9L9 3l-3 9H2"
                        stroke="#1F4842"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-base font-bold font-display text-forest leading-none">92%</div>
                    <div className="text-[10px] mt-0.5 text-forest/65">Policy score</div>
                  </div>
                </div>
              </div>

              {/* Savings YTD */}
              <div className="rounded-xl px-3 py-2 bg-parrot/12 border border-parrot/25">
                <div className="text-[10px] mb-0.5 text-white/45">Savings YTD</div>
                <div className="flex items-center gap-1.5">
                  <span className="text-base font-bold font-display text-white">$340K</span>
                  <span className="text-xs font-medium text-parrot">↑ 18.7%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Area chart */}
          <div className="relative">
            <svg viewBox="0 0 320 72" className="w-full overflow-visible">
              <defs>
                <linearGradient id="trip-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#BCF49D" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#BCF49D" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[15, 35, 55].map((y) => (
                <line
                  key={y}
                  x1="0" y1={y} x2="320" y2={y}
                  stroke="rgba(255,255,255,0.07)"
                  strokeWidth="1"
                />
              ))}

              <path d={CHART_AREA} fill="url(#trip-grad)" />
              <path
                d={CHART_LINE}
                stroke="#BCF49D"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <circle cx="320" cy="5" r="3.5" fill="#BCF49D" />
              <circle cx="320" cy="5" r="6"   fill="#BCF49D" fillOpacity="0.25" />

              {X_LABELS.map(([x, lbl]) => (
                <text
                  key={lbl}
                  x={x}
                  y="70"
                  fill="rgba(255,255,255,0.3)"
                  fontSize="6.5"
                  textAnchor="middle"
                >
                  {lbl}
                </text>
              ))}
            </svg>

            {/* Tooltip — uses bg-forest/90 for the dark overlay */}
            <div className="absolute top-1 left-[35%] pointer-events-none rounded-lg bg-forest/90 border border-white/15 px-2.5 py-1 text-xs font-medium text-white whitespace-nowrap">
              $420K · Apr 2026
            </div>
          </div>
        </div>
      </div>

      {/* Bottom stats */}
      <div className="px-10 pb-10">
        <div className="flex gap-8 mb-5">
          {STATS.map(({ value, label, accent }) => (
            <div key={label}>
              <div className={`text-2xl xl:text-3xl font-bold font-display mb-0.5 ${accent ? "text-parrot" : "text-white"}`}>
                {value}
              </div>
              <div className="text-[10px] tracking-widest font-medium text-white/35">
                {label}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-white/20">
          © 2026 Triponomics · Enterprise Travel Analytics
        </p>
      </div>
    </div>
  )
}

function MetricChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 min-w-0 rounded-xl px-3 py-2.5 bg-white/8 border border-white/9">
      <div className="text-[10px] mb-1 truncate text-white/45">{label}</div>
      <div className="text-lg font-bold font-display text-white">{value}</div>
    </div>
  )
}
