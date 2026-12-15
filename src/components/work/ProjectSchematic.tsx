import type { ProjectModelKind } from "@/content/site";

export function ProjectSchematic({
  kind,
  index,
  title,
}: {
  kind: ProjectModelKind;
  index: string;
  title: string;
}) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-subtle bg-surface bg-cad-grid">
      {/* Subtle radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_65%_40%,rgba(200,125,75,0.14),transparent_62%)]"
      />

      {/* Top technical header bar */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-border-subtle/80 bg-background/60 px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase text-foreground-muted backdrop-blur-xs">
        <span>DWG-{index} {"//"} {title}</span>
        <span className="text-accent">SCALE 1:1</span>
      </div>

      {/* Bespoke schematic illustration per GitHub project */}
      <svg
        viewBox="0 0 640 400"
        fill="none"
        role="img"
        aria-label={`${title} technical schematic`}
        className="h-full w-full pt-8"
      >
        {kind === "gyro" && (
          <g>
            {/* TradeDesk: NAV Curve & Verified Ledger Matrix */}
            <path d="M56 320H584" stroke="#283240" strokeWidth="1" />
            <path d="M56 260H584" stroke="#1b222c" strokeWidth="1" strokeDasharray="4 6" />
            <path d="M56 200H584" stroke="#1b222c" strokeWidth="1" strokeDasharray="4 6" />
            <path d="M56 140H584" stroke="#1b222c" strokeWidth="1" strokeDasharray="4 6" />
            {/* Equity curve */}
            <path
              d="M64 295 L132 276 L194 282 L258 232 L320 240 L388 184 L452 192 L516 138 L576 112"
              stroke="#c87d4b"
              strokeWidth="2.5"
            />
            <path
              d="M64 295 L132 276 L194 282 L258 232 L320 240 L388 184 L452 192 L516 138 L576 112 L576 320 L64 320 Z"
              fill="url(#copperFade)"
            />
            {/* Verified checkpoints */}
            {[
              [132, 276],
              [258, 232],
              [388, 184],
              [516, 138],
              [576, 112],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="5" fill="#090b0e" stroke="#c87d4b" strokeWidth="2" />
                <line x1={cx} y1={cy + 6} x2={cx} y2={320} stroke="#283240" strokeWidth="1" strokeDasharray="2 4" />
              </g>
            ))}
            {/* Telemetry callout */}
            <rect x="72" y="88" width="184" height="66" fill="#090b0e" stroke="#283240" strokeWidth="1" />
            <text x="86" y="112" fill="#8c96a4" fontSize="10" fontFamily="monospace">RECONCILIATION</text>
            <text x="86" y="136" fill="#f5f6f8" fontSize="18" fontWeight="700" fontFamily="monospace">3 BROKERS OK</text>
          </g>
        )}

        {kind === "steering" && (
          <g>
            {/* Fuzzy Steering FIS: Mamdani Membership & 25.6 deg Steer Vector */}
            <path d="M60 280H350" stroke="#283240" strokeWidth="1.2" />
            <path d="M60 120V280" stroke="#283240" strokeWidth="1.2" />
            {/* Membership triangles */}
            <path d="M60 280 L115 145 L185 280" stroke="#4c5563" strokeWidth="1.5" />
            <path d="M135 280 L210 145 L285 280" stroke="#c87d4b" strokeWidth="2" />
            <path d="M235 280 L300 145 L350 280" stroke="#4c5563" strokeWidth="1.5" />
            {/* Clipped centroid fill */}
            <polygon points="158,280 185,205 245,205 268,280" fill="rgba(200,125,75,0.22)" stroke="#df9563" strokeWidth="1.5" />
            <line x1="212" y1="130" x2="212" y2="294" stroke="#c87d4b" strokeWidth="1.5" strokeDasharray="4 4" />
            {/* Steering arc dial on right */}
            <circle cx="485" cy="215" r="88" stroke="#283240" strokeWidth="1.5" />
            <circle cx="485" cy="215" r="62" stroke="#1b222c" strokeWidth="1" strokeDasharray="3 5" />
            <line x1="485" y1="215" x2="485" y2="127" stroke="#4c5563" strokeWidth="1" strokeDasharray="3 4" />
            <line x1="485" y1="215" x2="526" y2="137" stroke="#c87d4b" strokeWidth="2.5" />
            <circle cx="485" cy="215" r="6" fill="#c87d4b" />
            <text x="435" y="330" fill="#f5f6f8" fontSize="14" fontWeight="700" fontFamily="monospace">θ = 25.6° CoG</text>
            <text x="64" y="314" fill="#8c96a4" fontSize="11" fontFamily="monospace">12 m · 70 km/h · MAMDANI</text>
          </g>
        )}

        {kind === "smartplug" && (
          <g>
            {/* Mudo Smart Plug: ESP32 + PZEM-004T AC Sine Wave & PCB Outline */}
            <rect x="74" y="106" width="210" height="196" fill="#090b0e" stroke="#283240" strokeWidth="1.5" />
            <rect x="94" y="126" width="96" height="62" fill="#11151c" stroke="#c87d4b" strokeWidth="1.5" />
            <text x="108" y="152" fill="#c87d4b" fontSize="11" fontFamily="monospace">ESP32-DEV</text>
            <text x="108" y="172" fill="#8c96a4" fontSize="10" fontFamily="monospace">OTA · LVGL</text>
            {/* Pin headers */}
            {Array.from({ length: 8 }, (_, i) => (
              <g key={i}>
                <circle cx={98 + i * 22} cy={276} r="3.5" stroke="#4c5563" strokeWidth="1.5" />
                <line x1={98 + i * 22} y1={242} x2={98 + i * 22} y2={272} stroke="#283240" strokeWidth="1" />
              </g>
            ))}
            {/* AC Power Waveform */}
            <path d="M324 204H574" stroke="#283240" strokeWidth="1" />
            <path
              d="M324 204 Q355 124 386 204 T448 204 T510 204 T572 204"
              stroke="#c87d4b"
              strokeWidth="2.2"
            />
            <path
              d="M324 204 Q355 162 386 204 T448 204 T510 204 T572 204"
              stroke="#8c96a4"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <text x="326" y="118" fill="#8c96a4" fontSize="11" fontFamily="monospace">PZEM-004T v3.0 METROLOGY</text>
            <text x="326" y="302" fill="#f5f6f8" fontSize="14" fontWeight="700" fontFamily="monospace">240V AC · 50Hz · LIVE</text>
          </g>
        )}

        {kind === "cnc" && (
          <g>
            {/* CNC Failure Predictor: Spindle Rotor & Supervised Risk Envelope */}
            <circle cx="205" cy="212" r="88" stroke="#283240" strokeWidth="1.5" />
            <circle cx="205" cy="212" r="60" stroke="#c87d4b" strokeWidth="2" strokeDasharray="18 8" />
            <circle cx="205" cy="212" r="26" fill="#11151c" stroke="#8c96a4" strokeWidth="1.5" />
            <line x1="95" y1="212" x2="315" y2="212" stroke="#283240" strokeWidth="1" />
            <line x1="205" y1="102" x2="205" y2="322" stroke="#283240" strokeWidth="1" />

            {/* Risk bar telemetry */}
            {[
              { label: "TORQUE", w: 175, c: "#c87d4b", y: 132 },
              { label: "TOOL WEAR", w: 138, c: "#8c96a4", y: 186 },
              { label: "THERMAL", w: 108, c: "#4c5563", y: 240 },
            ].map((bar) => (
              <g key={bar.label}>
                <text x="352" y={bar.y - 8} fill="#8c96a4" fontSize="10" fontFamily="monospace">
                  {bar.label}
                </text>
                <rect x="352" y={bar.y} width="212" height="14" fill="#090b0e" stroke="#283240" strokeWidth="1" />
                <rect x="353" y={bar.y + 1} width={bar.w} height="12" fill={bar.c} />
              </g>
            ))}
            <text x="352" y="306" fill="#f5f6f8" fontSize="13" fontWeight="700" fontFamily="monospace">
              SUPERVISED CLASSIFIER v1.2
            </text>
          </g>
        )}

        <defs>
          <linearGradient id="copperFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c87d4b" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#c87d4b" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Bottom corner metadata */}
      <div className="pointer-events-none absolute right-4 bottom-3 font-mono text-[10px] tracking-[0.14em] uppercase text-foreground-muted">
        CAD / TELEMETRY PLATE
      </div>
    </div>
  );
}
