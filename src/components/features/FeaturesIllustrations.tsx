import React from 'react';

export function GraphicsStageIllustration() {
  return (
    <svg
      viewBox="0 0 440 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="GPU-accelerated Stage3D viewport, vector artwork, and Starling UI layers"
    >
      <defs>
        <pattern id="gfx-dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="var(--air-illus-stroke)" opacity="0.65" />
        </pattern>
        <radialGradient id="gfx-glow" cx="50%" cy="48%" r="52%">
          <stop offset="0%" stopColor="var(--air-illus-blue)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--air-illus-blue)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="440" height="300" rx="20" fill="var(--air-illus-bg)" />
      <rect width="440" height="300" rx="20" fill="url(#gfx-dots)" />
      <circle cx="220" cy="148" r="120" fill="url(#gfx-glow)" />

      {/* Main GPU Stage Window */}
      <rect
        x="28"
        y="26"
        width="284"
        height="218"
        rx="16"
        fill="var(--air-illus-card)"
        stroke="var(--air-illus-stroke-strong)"
        strokeWidth="1.5"
      />
      <path
        d="M29 42C29 33.7157 35.7157 27 44 27H296C304.284 27 311 33.7157 311 42V54H29V42Z"
        fill="var(--air-illus-card-alt)"
      />
      <circle cx="46" cy="40.5" r="3.5" fill="var(--air-illus-accent)" />
      <circle cx="58" cy="40.5" r="3.5" fill="var(--air-illus-blue)" />
      <circle cx="70" cy="40.5" r="3.5" fill="var(--air-illus-teal)" />

      {/* 60 FPS Pill Badge */}
      <rect x="234" y="33" width="64" height="15" rx="7.5" fill="var(--air-illus-teal-soft)" />
      <circle cx="244" cy="40.5" r="3" fill="var(--air-illus-teal)" />
      <rect x="252" y="38" width="36" height="5" rx="2.5" fill="var(--air-illus-teal)" />

      {/* Inner 3D / Vector Stage Canvas */}
      <rect
        x="44"
        y="68"
        width="252"
        height="160"
        rx="12"
        fill="var(--air-illus-bg)"
        stroke="var(--air-illus-stroke)"
        strokeWidth="1"
      />

      {/* Isometric 3D Faceted Prism */}
      <g transform="translate(118 92)">
        <polygon
          points="52,0 100,26 52,52 4,26"
          fill="var(--air-illus-blue-soft)"
          stroke="var(--air-illus-blue)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon
          points="4,26 52,52 52,106 4,80"
          fill="var(--air-illus-accent-soft)"
          stroke="var(--air-illus-accent)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon
          points="100,26 52,52 52,106 100,80"
          fill="var(--air-illus-teal-soft)"
          stroke="var(--air-illus-teal)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="52" cy="52" r="7" fill="var(--air-illus-accent)" />
      </g>

      {/* Smooth Vector Bezier Curve & Handles */}
      <path
        d="M58 198 C92 126, 178 214, 280 112"
        stroke="var(--air-illus-accent)"
        strokeWidth="2.2"
        strokeDasharray="5 4"
      />
      <circle cx="58" cy="198" r="5" fill="var(--air-illus-blue)" />
      <circle cx="280" cy="112" r="5" fill="var(--air-illus-teal)" />

      {/* Floating Right Stack: Layer / Shader Cards */}
      <g transform="translate(274 66)">
        <rect
          width="138"
          height="68"
          rx="14"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-blue)"
          strokeWidth="1.75"
        />
        <rect x="14" y="14" width="28" height="28" rx="8" fill="var(--air-illus-blue-soft)" />
        <polygon points="28,21 36,35 20,35" fill="var(--air-illus-blue)" />
        <rect x="50" y="18" width="66" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.78" />
        <rect x="50" y="31" width="48" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.5" />
        <rect x="14" y="50" width="110" height="6" rx="3" fill="var(--air-illus-blue-soft)" />
        <rect x="14" y="50" width="76" height="6" rx="3" fill="var(--air-illus-blue)" opacity="0.85" />
      </g>

      <g transform="translate(274 150)">
        <rect
          width="138"
          height="68"
          rx="14"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-teal)"
          strokeWidth="1.75"
        />
        <rect x="14" y="14" width="28" height="28" rx="8" fill="var(--air-illus-teal-soft)" />
        <circle cx="28" cy="28" r="7" fill="var(--air-illus-teal)" />
        <rect x="50" y="18" width="62" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.78" />
        <rect x="50" y="31" width="52" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.5" />
        <rect x="14" y="50" width="110" height="6" rx="3" fill="var(--air-illus-teal-soft)" />
        <rect x="14" y="50" width="92" height="6" rx="3" fill="var(--air-illus-teal)" opacity="0.85" />
      </g>

      {/* Bottom Floating Rendering Pipeline Pill */}
      <g transform="translate(120 226)">
        <rect
          width="206"
          height="46"
          rx="14"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-stroke-strong)"
          strokeWidth="1.5"
        />
        <circle cx="24" cy="23" r="8" fill="var(--air-illus-accent-soft)" />
        <circle cx="24" cy="23" r="4" fill="var(--air-illus-accent)" />
        <rect x="42" y="15" width="78" height="6" rx="3" fill="var(--air-illus-ink)" opacity="0.75" />
        <rect x="42" y="26" width="54" height="5" rx="2.5" fill="var(--air-illus-muted)" opacity="0.5" />
        <rect x="140" y="14" width="52" height="18" rx="9" fill="var(--air-illus-accent-soft)" />
        <rect x="150" y="20" width="32" height="6" rx="3" fill="var(--air-illus-accent)" />
      </g>
    </svg>
  );
}

export function ScoutWorkflowIllustration() {
  return (
    <svg
      viewBox="0 0 440 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Fast local debugging with ADL simulator and frame profiling in Adobe Scout"
    >
      <rect width="440" height="300" rx="20" fill="var(--air-illus-bg)" />

      {/* Main Telemetry / Scout Profiler Window */}
      <rect
        x="24"
        y="24"
        width="392"
        height="174"
        rx="16"
        fill="var(--air-illus-card)"
        stroke="var(--air-illus-stroke-strong)"
        strokeWidth="1.5"
      />
      <path
        d="M25 40C25 31.7157 31.7157 25 40 25H400C408.284 25 415 31.7157 415 40V52H25V40Z"
        fill="var(--air-illus-card-alt)"
      />
      <circle cx="43" cy="38.5" r="3.5" fill="var(--air-illus-accent)" />
      <circle cx="55" cy="38.5" r="3.5" fill="var(--air-illus-blue)" />
      <circle cx="67" cy="38.5" r="3.5" fill="var(--air-illus-teal)" />
      <rect x="154" y="34" width="132" height="9" rx="4.5" fill="var(--air-illus-card)" />

      {/* 16ms Frame Budget Dashed Line */}
      <line
        x1="44"
        y1="88"
        x2="396"
        y2="88"
        stroke="var(--air-illus-accent)"
        strokeWidth="1.5"
        strokeDasharray="5 4"
        opacity="0.7"
      />

      {/* Frame-Time Stacked Telemetry Bars */}
      {[
        { x: 48, h1: 28, h2: 18, h3: 10 },
        { x: 74, h1: 34, h2: 20, h3: 12 },
        { x: 100, h1: 24, h2: 16, h3: 8 },
        { x: 126, h1: 42, h2: 24, h3: 14 },
        { x: 152, h1: 30, h2: 18, h3: 10 },
        { x: 178, h1: 26, h2: 16, h3: 8 },
        { x: 204, h1: 48, h2: 28, h3: 16 },
        { x: 230, h1: 32, h2: 20, h3: 10 },
        { x: 256, h1: 28, h2: 16, h3: 9 },
        { x: 282, h1: 36, h2: 22, h3: 12 },
        { x: 308, h1: 24, h2: 14, h3: 8 },
        { x: 334, h1: 30, h2: 18, h3: 10 },
        { x: 360, h1: 26, h2: 16, h3: 9 },
      ].map((bar) => {
        const base = 178;
        const y1 = base - bar.h1;
        const y2 = y1 - bar.h2 - 2;
        const y3 = y2 - bar.h3 - 2;
        return (
          <g key={bar.x}>
            <rect x={bar.x} y={y1} width="16" height={bar.h1} rx="4" fill="var(--air-illus-blue)" opacity="0.85" />
            <rect x={bar.x} y={y2} width="16" height={bar.h2} rx="4" fill="var(--air-illus-teal)" opacity="0.88" />
            <rect x={bar.x} y={y3} width="16" height={bar.h3} rx="4" fill="var(--air-illus-accent)" opacity="0.88" />
          </g>
        );
      })}

      {/* Bottom Left: Breakpoint / IDE Debug Card */}
      <g transform="translate(24 212)">
        <rect
          width="188"
          height="66"
          rx="14"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-stroke-strong)"
          strokeWidth="1.5"
        />
        <circle cx="26" cy="24" r="6" fill="var(--air-illus-accent)" />
        <rect x="42" y="20" width="96" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.75" />
        <circle cx="26" cy="44" r="5" fill="var(--air-illus-teal-soft)" stroke="var(--air-illus-teal)" strokeWidth="2" />
        <rect x="42" y="40" width="122" height="7" rx="3.5" fill="var(--air-illus-muted)" opacity="0.5" />
      </g>

      {/* Connection Signal */}
      <path
        d="M212 245 H232"
        stroke="var(--air-illus-teal)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="3 4"
      />

      {/* Bottom Right: USB / Wi-Fi Live Device Sync Card */}
      <g transform="translate(232 212)">
        <rect
          width="184"
          height="66"
          rx="14"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-teal)"
          strokeWidth="1.75"
        />
        <rect x="16" y="16" width="34" height="34" rx="10" fill="var(--air-illus-teal-soft)" />
        <path
          d="M26 31 C30 27, 36 27, 40 31 M29 35 C31.5 32.5, 34.5 32.5, 37 35"
          stroke="var(--air-illus-teal)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="33" cy="40" r="2.2" fill="var(--air-illus-teal)" />
        <rect x="60" y="21" width="94" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.75" />
        <rect x="60" y="36" width="66" height="6" rx="3" fill="var(--air-illus-teal)" opacity="0.8" />
      </g>
    </svg>
  );
}

export function AirArchitectureIllustration() {
  return (
    <svg
      viewBox="0 0 440 310"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Adobe AIR architecture layering ActionScript, HTML/JS, and Native Extensions on top of the cross-platform AIR Runtime"
    >
      <defs>
        <pattern id="arch-dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="var(--air-illus-stroke)" opacity="0.65" />
        </pattern>
        <radialGradient id="arch-glow" cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="var(--air-illus-accent)" stopOpacity="0.2" />
          <stop offset="100%" stopColor="var(--air-illus-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="440" height="310" rx="20" fill="var(--air-illus-bg)" />
      <rect width="440" height="310" rx="20" fill="url(#arch-dots)" />
      <circle cx="220" cy="164" r="120" fill="url(#arch-glow)" />

      {/* Top Row: 3 App & Extension Authoring Layers */}
      <g transform="translate(26 26)">
        <rect
          width="118"
          height="78"
          rx="14"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-accent)"
          strokeWidth="1.75"
        />
        <rect x="14" y="14" width="32" height="20" rx="6" fill="var(--air-illus-accent-soft)" />
        <rect x="20" y="21" width="20" height="6" rx="3" fill="var(--air-illus-accent)" />
        <rect x="14" y="44" width="84" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.78" />
        <rect x="14" y="57" width="64" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.5" />
      </g>

      <g transform="translate(161 26)">
        <rect
          width="118"
          height="78"
          rx="14"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-blue)"
          strokeWidth="1.75"
        />
        <rect x="14" y="14" width="32" height="20" rx="6" fill="var(--air-illus-blue-soft)" />
        <circle cx="30" cy="24" r="5" fill="var(--air-illus-blue)" />
        <rect x="14" y="44" width="76" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.78" />
        <rect x="14" y="57" width="58" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.5" />
      </g>

      <g transform="translate(296 26)">
        <rect
          width="118"
          height="78"
          rx="14"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-teal)"
          strokeWidth="1.75"
        />
        <rect x="14" y="14" width="32" height="20" rx="6" fill="var(--air-illus-teal-soft)" />
        <polygon points="30,18 36,29 24,29" fill="var(--air-illus-teal)" />
        <rect x="14" y="44" width="88" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.78" />
        <rect x="14" y="57" width="68" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.5" />
      </g>

      {/* Downward Connectors into AIR Runtime Core */}
      <path d="M85 104 V128" stroke="var(--air-illus-accent)" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M220 104 V128" stroke="var(--air-illus-blue)" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M355 104 V128" stroke="var(--air-illus-teal)" strokeWidth="2" strokeDasharray="4 3" />

      {/* Middle Core Layer: Adobe AIR Runtime & APIs */}
      <g transform="translate(26 128)">
        <rect
          width="388"
          height="74"
          rx="18"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-accent)"
          strokeWidth="2"
        />
        <rect x="14" y="13" width="48" height="48" rx="13" fill="var(--air-illus-accent-soft)" />
        <path
          d="M37 44.5c-2.6-.7-4.1-3.3-3.4-5.9.7-2.6 3.3-4.1 5.9-3.4 2.6.7 4.1 3.3 3.4 5.9-.7 2.6-3.3 4.1-5.9 3.4zm11.9-.9c-.1-.1-.2-.3-.3-.4-1.4-1.5-2.5-3.1-3.1-5.1-.1-.2-.1-.3-.1-.5-.5-1.9-.4-3.9.1-5.9 0 0 .1-.3.1-.5.4-2.5-1.1-4.9-3.6-5.5-2.5-.7-5.1.8-6 3.2-.1.1-.1.3-.1.3-.6 1.9-1.5 3.7-2.8 5.1-1.5 1.6-3.5 2.7-5.6 3.3-2.6.7-4.2 3.4-3.5 6 .7 2.6 3.4 4.2 6 3.5 1.9-.5 3.9-.6 5.9-.1.2.1.3.1.5.1 1.9.6 3.6 1.6 5.1 3.1.2.2.3.3.5.4 1.9 1.5 4.7 1.4 6.5-.4 1.7-1.8 1.9-4.6.3-6.5z"
          fill="var(--air-illus-accent)"
        />
        <rect x="76" y="18" width="136" height="9" rx="4.5" fill="var(--air-illus-ink)" opacity="0.82" />
        <rect x="76" y="34" width="204" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.5" />
        <rect x="76" y="48" width="54" height="10" rx="5" fill="var(--air-illus-accent-soft)" />
        <rect x="138" y="48" width="54" height="10" rx="5" fill="var(--air-illus-blue-soft)" />
        <rect x="200" y="48" width="54" height="10" rx="5" fill="var(--air-illus-teal-soft)" />
        <rect x="262" y="48" width="54" height="10" rx="5" fill="var(--air-illus-card-alt)" />
        <circle cx="358" cy="37" r="10" fill="var(--air-illus-teal-soft)" />
        <circle cx="358" cy="37" r="4.5" fill="var(--air-illus-teal)" />
      </g>

      {/* Fan-out Connectors to Target Platforms */}
      <path d="M108 202 V228" stroke="var(--air-illus-stroke-strong)" strokeWidth="2" />
      <path d="M220 202 V228" stroke="var(--air-illus-stroke-strong)" strokeWidth="2" />
      <path d="M332 202 V228" stroke="var(--air-illus-stroke-strong)" strokeWidth="2" />

      {/* Bottom Row: Desktop / Mobile / TV Platform Targets */}
      <g transform="translate(26 228)">
        <rect
          width="118"
          height="54"
          rx="14"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-stroke-strong)"
          strokeWidth="1.5"
        />
        <rect x="14" y="14" width="26" height="26" rx="8" fill="var(--air-illus-blue-soft)" />
        <rect x="20" y="20" width="14" height="10" rx="2" stroke="var(--air-illus-blue)" strokeWidth="1.8" />
        <rect x="48" y="18" width="52" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.72" />
        <rect x="48" y="30" width="38" height="5" rx="2.5" fill="var(--air-illus-muted)" opacity="0.5" />
      </g>

      <g transform="translate(161 228)">
        <rect
          width="118"
          height="54"
          rx="14"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-stroke-strong)"
          strokeWidth="1.5"
        />
        <rect x="14" y="14" width="26" height="26" rx="8" fill="var(--air-illus-accent-soft)" />
        <rect x="22" y="19" width="10" height="16" rx="2.5" stroke="var(--air-illus-accent)" strokeWidth="1.8" />
        <rect x="48" y="18" width="48" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.72" />
        <rect x="48" y="30" width="42" height="5" rx="2.5" fill="var(--air-illus-muted)" opacity="0.5" />
      </g>

      <g transform="translate(296 228)">
        <rect
          width="118"
          height="54"
          rx="14"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-stroke-strong)"
          strokeWidth="1.5"
        />
        <rect x="14" y="14" width="26" height="26" rx="8" fill="var(--air-illus-teal-soft)" />
        <rect x="19" y="21" width="16" height="10" rx="2" stroke="var(--air-illus-teal)" strokeWidth="1.8" />
        <rect x="48" y="18" width="42" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.72" />
        <rect x="48" y="30" width="46" height="5" rx="2.5" fill="var(--air-illus-muted)" opacity="0.5" />
      </g>
    </svg>
  );
}
