import type { ProjectModelKind } from "@/content/site";

export function ProjectSchematic({
  kind,
  title,
}: {
  kind: ProjectModelKind;
  index?: string;
  title: string;
}) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_28%,rgba(150,97,59,0.10),transparent_62%)]"
      />

      <svg
        viewBox="0 0 640 400"
        fill="none"
        role="img"
        aria-label={`${title} visual diagram`}
        className="photo-frame-inner h-full w-full"
      >
        {kind === "gyro" && (
          <g>
            {/* TradeDesk: Minimalist equity line & verified statement balance */}
            <path d="M72 308H568" stroke="#d8d3c9" strokeWidth="1.2" />
            <path d="M72 248H568" stroke="#e6e2da" strokeWidth="1" />
            <path d="M72 188H568" stroke="#e6e2da" strokeWidth="1" />
            <path d="M72 128H568" stroke="#e6e2da" strokeWidth="1" />
            <path
              d="M80 286 L154 268 L226 274 L296 220 L368 228 L442 164 L506 170 L560 112"
              stroke="#96613b"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M80 286 L154 268 L226 274 L296 220 L368 228 L442 164 L506 170 L560 112 L560 308 L80 308 Z"
              fill="url(#warmFill)"
            />
            {[
              [154, 268],
              [296, 220],
              [442, 164],
              [560, 112],
            ].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="5.5"
                fill="#f8f7f4"
                stroke="#141518"
                strokeWidth="2"
              />
            ))}
          </g>
        )}

        {kind === "steering" && (
          <g>
            {/* Fuzzy Steering FIS: Clean geometric membership & steering dial */}
            <path d="M72 288H356" stroke="#d8d3c9" strokeWidth="1.2" />
            <path d="M72 288 L138 140 L214 288" stroke="#b9b3a8" strokeWidth="1.5" />
            <path d="M148 288 L224 134 L300 288" stroke="#96613b" strokeWidth="2.2" />
            <path d="M234 288 L296 154 L356 288" stroke="#b9b3a8" strokeWidth="1.5" />
            <polygon
              points="174,288 198,214 252,214 274,288"
              fill="rgba(150,97,59,0.18)"
              stroke="#96613b"
              strokeWidth="1.5"
            />
            <circle cx="478" cy="206" r="82" stroke="#d8d3c9" strokeWidth="1.5" />
            <circle cx="478" cy="206" r="56" stroke="#e6e2da" strokeWidth="1.2" />
            <line x1="478" y1="206" x2="478" y2="124" stroke="#b9b3a8" strokeWidth="1.2" strokeDasharray="3 4" />
            <line x1="478" y1="206" x2="516" y2="132" stroke="#141518" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="478" cy="206" r="6" fill="#96613b" />
          </g>
        )}

        {kind === "smartplug" && (
          <g>
            {/* Mudo Smart Plug: Minimalist hardware silhouette + smooth AC sine wave */}
            <rect x="86" y="102" width="194" height="196" rx="18" fill="#f8f7f4" stroke="#d8d3c9" strokeWidth="1.5" />
            <rect x="114" y="130" width="138" height="72" rx="10" fill="#141518" />
            <circle cx="144" cy="250" r="10" stroke="#96613b" strokeWidth="2" />
            <circle cx="222" cy="250" r="10" stroke="#96613b" strokeWidth="2" />
            <rect x="174" y="242" width="18" height="16" rx="3" fill="#d8d3c9" />
            <path d="M324 200H556" stroke="#d8d3c9" strokeWidth="1.2" />
            <path
              d="M324 200 Q353 122 382 200 T440 200 T498 200 T556 200"
              stroke="#96613b"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
        )}

        {kind === "cnc" && (
          <g>
            {/* CNC Failure Predictor: Concentric spindle rings + refined telemetry bars */}
            <circle cx="204" cy="200" r="84" stroke="#d8d3c9" strokeWidth="1.5" />
            <circle cx="204" cy="200" r="56" stroke="#96613b" strokeWidth="2" strokeDasharray="16 8" />
            <circle cx="204" cy="200" r="24" fill="#f8f7f4" stroke="#141518" strokeWidth="1.8" />
            {[
              { w: 186, c: "#141518", y: 142 },
              { w: 144, c: "#96613b", y: 192 },
              { w: 108, c: "#b9b3a8", y: 242 },
            ].map((bar, i) => (
              <g key={i}>
                <rect x="344" y={bar.y} width="212" height="14" rx="7" fill="#e6e2da" />
                <rect x="344" y={bar.y} width={bar.w} height="14" rx="7" fill={bar.c} />
              </g>
            ))}
          </g>
        )}

        <defs>
          <linearGradient id="warmFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#96613b" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#96613b" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
