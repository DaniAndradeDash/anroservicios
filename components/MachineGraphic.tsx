import type { MachineType } from "@/lib/content";

/**
 * Ilustraciones técnicas de equipo. Se usan en lugar de fotos genéricas para
 * mantener una identidad consistente; pueden reemplazarse por fotos reales.
 */
export function MachineGraphic({ type }: { type: MachineType }) {
  return (
    <svg
      viewBox="0 0 240 150"
      className="machine-graphic"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      >
        {type === "screed" && (
          <>
            <path d="M22 28h196" stroke="var(--amber)" strokeWidth="1" strokeDasharray="3 7" opacity=".7" />
            <path d="m120 20-7 10h14l-7-10Z" fill="var(--amber)" stroke="none" />
            <path d="M120 30v42" />
            <rect x="28" y="92" width="184" height="18" rx="2" />
            <path d="M28 95h184" stroke="var(--red)" strokeWidth="3" />
            <path d="M48 110v14M192 110v14" />
            <circle cx="48" cy="128" r="6" />
            <circle cx="192" cy="128" r="6" />
            <rect x="96" y="70" width="48" height="22" rx="3" />
            <rect x="108" y="58" width="24" height="12" rx="2" />
            <path d="M60 92v-7h30v7M150 92v-7h30v7" />
            <rect x="160" y="72" width="26" height="18" rx="2" />
            <circle cx="167" cy="81" r="2.2" fill="var(--red)" stroke="none" />
            <circle cx="174" cy="81" r="2.2" fill="var(--amber)" stroke="none" />
            <path d="M64 84h18M88 84h4M110 50v8" opacity=".6" />
          </>
        )}

        {type === "trowel" && (
          <>
            <circle cx="118" cy="82" r="54" />
            <circle cx="118" cy="82" r="46" strokeDasharray="2 6" opacity=".5" />
            {[0, 90, 180, 270].map((rotation) => (
              <rect
                key={rotation}
                x="-8"
                y="-42"
                width="16"
                height="29"
                rx="2"
                transform={`translate(118 82) rotate(${rotation})`}
              />
            ))}
            <rect x="-9" y="-42" width="18" height="29" rx="2" transform="translate(118 82) rotate(45)" stroke="var(--red)" />
            <circle cx="118" cy="82" r="16" fill="var(--panel, #11151b)" />
            <circle cx="118" cy="82" r="5.5" fill="var(--red)" stroke="none" />
            <circle cx="118" cy="70" r="1.6" fill="var(--amber)" stroke="none" />
            <circle cx="130" cy="82" r="1.6" fill="var(--amber)" stroke="none" />
            <circle cx="118" cy="94" r="1.6" fill="var(--amber)" stroke="none" />
            <circle cx="106" cy="82" r="1.6" fill="var(--amber)" stroke="none" />
            <path d="M172 82h32" />
            <rect x="202" y="74" width="16" height="16" rx="4" />
            <path d="M210 74v16" />
            <path d="M30 44h8M30 44v8M206 120h8M206 112v8" opacity=".45" />
          </>
        )}

        {type === "trowel-double" && (
          <>
            <circle cx="78" cy="88" r="40" />
            <circle cx="162" cy="88" r="40" />
            <path d="M78 48h84M78 128h84" opacity=".45" strokeDasharray="3 5" />
            {[78, 162].map((cx) =>
              [0, 90, 180, 270].map((rotation) => (
                <rect
                  key={`${cx}-${rotation}`}
                  x="-6"
                  y="-28"
                  width="12"
                  height="19"
                  rx="2"
                  transform={`translate(${cx} 88) rotate(${rotation})`}
                />
              )),
            )}
            <rect x="-7" y="-28" width="14" height="19" rx="2" transform="translate(78 88) rotate(45)" stroke="var(--red)" />
            <rect x="110" y="70" width="20" height="36" rx="4" fill="var(--panel, #11151b)" />
            <circle cx="120" cy="88" r="5" fill="var(--red)" stroke="none" />
            <path d="M120 48V36h34" />
            <rect x="150" y="30" width="18" height="12" rx="3" />
            <path d="M34 44h8M34 44v8M206 120h8M206 112v8" opacity=".45" />
          </>
        )}

        {type === "generator" && (
          <>
            <rect x="48" y="48" width="144" height="62" rx="5" />
            <path d="M66 48V34h108v14" />
            <path d="M80 34V26h18v8M142 34V26h18v8" />
            <path d="M48 104v12M192 104v12" />
            <circle cx="72" cy="124" r="10" />
            <circle cx="72" cy="124" r="3" />
            <circle cx="168" cy="124" r="10" />
            <circle cx="168" cy="124" r="3" />
            <rect x="156" y="56" width="26" height="24" rx="2" />
            <circle cx="163" cy="64" r="2" fill="var(--amber)" stroke="none" />
            <circle cx="171" cy="64" r="2" fill="var(--green)" stroke="none" />
            <path d="M162 72h14M162 76h9" opacity=".6" />
            <path d="m104 78-8 12h10l-5 10 15-16h-11l6-6" stroke="var(--red)" />
            <path d="M58 61h10M58 66h10M58 71h6" opacity=".55" />
            <path d="M192 65h8v20h-8" />
            <path d="M198 56v9" opacity=".6" />
            <path d="M30 44h8M30 44v8M208 120h8M208 112v8" opacity=".45" />
          </>
        )}

        {type === "breaker" && (
          <>
            <rect x="100" y="14" width="40" height="58" rx="7" />
            <path d="M84 30h16v10M156 30h-16v10" />
            <path d="M84 30v-8M156 30v-8" opacity=".55" />
            <rect x="108" y="72" width="24" height="12" rx="2" />
            <path d="M114 84h12l-3 38h-6l-3-38Z" />
            <path d="M104 128h32" />
            <path d="M92 140h56" strokeDasharray="3 6" opacity=".5" />
            <path d="m88 18-8-8M152 18l8-8" stroke="var(--red)" />
            <path d="M112 24h16M112 30h16M112 36h10" opacity=".55" />
            <circle cx="120" cy="54" r="4" fill="var(--amber)" stroke="none" />
            <path d="M100 44h-8M148 44h8" stroke="var(--amber)" opacity=".7" />
            <path d="M30 44h8M30 44v8M208 120h8M208 112v8" opacity=".45" />
          </>
        )}

        {type === "vibrator" && (
          <>
            <rect x="30" y="56" width="66" height="46" rx="4" />
            <rect x="44" y="42" width="34" height="14" rx="2" />
            <path d="M52 42v-6M96 66h8" />
            <path d="M96 78h30c16 0 16 28 34 28h40" strokeWidth="4" />
            <rect x="200" y="99" width="28" height="14" rx="7" fill="var(--panel, #11151b)" />
            <path d="M208 106h10" stroke="var(--red)" />
            <circle cx="48" cy="80" r="7" />
            <circle cx="48" cy="80" r="2" fill="var(--red)" stroke="none" />
            <path d="M64 78h18M64 84h12M64 90h8" opacity=".55" />
            <path d="M40 56V44h10" opacity=".5" />
            <path d="M213 92c3-3 6-4 9-4M213 120c3 3 6 4 9 4" stroke="var(--amber)" opacity=".65" />
            <path d="M30 112h48" />
            <path d="M30 44h8M30 44v8M208 120h8M208 112v8" opacity=".45" />
          </>
        )}

        {type === "compactor" && (
          <>
            <rect x="34" y="110" width="172" height="14" rx="2" />
            <path d="M34 113h172" stroke="var(--red)" strokeWidth="3" />
            <rect x="70" y="62" width="72" height="46" rx="4" />
            <rect x="82" y="48" width="30" height="14" rx="2" />
            <path d="M142 84c26-20 44-28 58-24" strokeWidth="4" />
            <rect x="196" y="52" width="26" height="12" rx="6" transform="rotate(-12 196 52)" />
            <circle cx="96" cy="84" r="10" />
            <circle cx="96" cy="84" r="3" />
            <path d="M112 74h18M112 82h14M112 90h10" opacity=".55" />
            <path d="M70 62V52h12v10" />
            <path d="M52 24h8M52 24v8M208 134h8M208 126v8" opacity=".45" />
            <path d="M44 128c4 3 8 4 12 4M154 128c4 0 8-1 12-4" stroke="var(--amber)" opacity=".6" />
          </>
        )}
      </g>
    </svg>
  );
}
