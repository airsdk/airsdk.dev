import React from 'react';

export function CrossPlatformIllustration() {
  return (
    <svg
      viewBox="0 0 440 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Single ActionScript codebase deploying to desktop, mobile, and TV"
    >
      <defs>
        <pattern id="cp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="var(--air-illus-stroke)" opacity="0.65" />
        </pattern>
        <radialGradient id="cp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--air-illus-accent)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--air-illus-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="440" height="300" rx="20" fill="var(--air-illus-bg)" />
      <rect width="440" height="300" rx="20" fill="url(#cp-grid)" />
      <circle cx="220" cy="150" r="105" fill="url(#cp-glow)" />

      {/* Connecting signal lines */}
      <path
        d="M220 150 C170 150, 145 100, 108 100"
        stroke="var(--air-illus-accent)"
        strokeWidth="2"
        strokeDasharray="4 4"
        opacity="0.7"
      />
      <path
        d="M220 150 C270 150, 295 96, 336 96"
        stroke="var(--air-illus-blue)"
        strokeWidth="2"
        strokeDasharray="4 4"
        opacity="0.75"
      />
      <path
        d="M220 150 C175 150, 155 210, 120 214"
        stroke="var(--air-illus-teal)"
        strokeWidth="2"
        strokeDasharray="4 4"
        opacity="0.75"
      />
      <path
        d="M220 150 C268 150, 290 210, 326 214"
        stroke="var(--air-illus-accent)"
        strokeWidth="2"
        strokeDasharray="4 4"
        opacity="0.7"
      />

      {/* Desktop App Window (Top Left) */}
      <g transform="translate(26 42)">
        <rect
          width="118"
          height="84"
          rx="12"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-stroke-strong)"
          strokeWidth="1.5"
        />
        <rect
          x="1"
          y="1"
          width="116"
          height="20"
          rx="11"
          fill="var(--air-illus-card-alt)"
        />
        <circle cx="13" cy="11" r="2.5" fill="var(--air-illus-accent)" />
        <circle cx="22" cy="11" r="2.5" fill="var(--air-illus-stroke-strong)" />
        <circle cx="31" cy="11" r="2.5" fill="var(--air-illus-stroke-strong)" />
        <rect x="12" y="30" width="54" height="8" rx="4" fill="var(--air-illus-ink)" opacity="0.75" />
        <rect x="12" y="44" width="92" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.45" />
        <rect x="12" y="56" width="70" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.35" />
        <rect x="12" y="68" width="38" height="7" rx="3.5" fill="var(--air-illus-accent)" opacity="0.85" />
      </g>

      {/* Mobile Device (Top Right) */}
      <g transform="translate(324 34)">
        <rect
          width="74"
          height="112"
          rx="16"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-stroke-strong)"
          strokeWidth="1.5"
        />
        <rect x="24" y="9" width="26" height="4" rx="2" fill="var(--air-illus-stroke-strong)" />
        <rect x="10" y="22" width="54" height="36" rx="8" fill="var(--air-illus-blue-soft)" />
        <circle cx="37" cy="40" r="10" fill="var(--air-illus-blue)" opacity="0.85" />
        <rect x="10" y="66" width="54" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.65" />
        <rect x="10" y="79" width="38" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.45" />
        <rect x="22" y="96" width="30" height="5" rx="2.5" fill="var(--air-illus-stroke-strong)" />
      </g>

      {/* Tablet / Game Stage (Bottom Left) */}
      <g transform="translate(36 174)">
        <rect
          width="116"
          height="78"
          rx="12"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-stroke-strong)"
          strokeWidth="1.5"
        />
        <rect x="10" y="10" width="96" height="58" rx="8" fill="var(--air-illus-teal-soft)" />
        <polygon points="32,54 50,28 68,54" fill="var(--air-illus-teal)" opacity="0.85" />
        <circle cx="78" cy="30" r="7" fill="var(--air-illus-accent)" opacity="0.85" />
        <rect x="18" y="56" width="80" height="4" rx="2" fill="var(--air-illus-ink)" opacity="0.2" />
      </g>

      {/* TV / Large Screen (Bottom Right) */}
      <g transform="translate(298 176)">
        <rect
          width="112"
          height="70"
          rx="12"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-stroke-strong)"
          strokeWidth="1.5"
        />
        <rect x="12" y="14" width="38" height="42" rx="6" fill="var(--air-illus-accent-soft)" />
        <polygon points="27,27 27,43 40,35" fill="var(--air-illus-accent)" />
        <rect x="58" y="18" width="42" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.7" />
        <rect x="58" y="31" width="34" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.45" />
        <rect x="58" y="43" width="28" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.35" />
        <rect x="42" y="76" width="28" height="5" rx="2.5" fill="var(--air-illus-stroke-strong)" />
      </g>

      {/* Central AIR SDK Core Hub */}
      <g transform="translate(178 108)">
        <rect
          width="84"
          height="84"
          rx="22"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-accent)"
          strokeWidth="2"
        />
        <rect x="8" y="8" width="68" height="68" rx="16" fill="var(--air-illus-accent-soft)" />
        <path
          d="M40.3 50.4c-3.7-1-5.9-4.8-4.9-8.5 1-3.7 4.8-5.9 8.5-4.9 3.7 1 5.9 4.8 4.9 8.5-1 3.7-4.8 5.9-8.5 4.9zm17.2-1.3c-.1-.1-.3-.4-.5-.6-2-2.1-3.6-4.5-4.4-7.3-.1-.3-.1-.5-.2-.8-.7-2.8-.6-5.7.1-8.5 0 0 .1-.4.1-.7.6-3.6-1.6-7.1-5.2-8-3.6-1-7.4 1.1-8.6 4.6-.1.1-.1.4-.1.4-.8 2.8-2.1 5.3-4.1 7.4-2.2 2.3-5 3.9-8.1 4.7-3.8 1-6 4.9-5 8.7 1 3.8 4.9 6 8.7 5 2.8-.7 5.7-.8 8.5-.1.3.1.5.1.8.2 2.7.8 5.2 2.3 7.3 4.4.3.3.5.4.7.6 2.8 2.1 6.8 2 9.4-.6 2.5-2.6 2.7-6.7.4-9.4z"
          fill="var(--air-illus-accent)"
        />
      </g>
    </svg>
  );
}

export function MatureEnvironmentIllustration() {
  return (
    <svg
      viewBox="0 0 440 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Mature ActionScript tooling, animation timeline, and rich visual stage"
    >
      <rect width="440" height="300" rx="20" fill="var(--air-illus-bg)" />

      {/* Main Studio IDE Canvas */}
      <rect
        x="28"
        y="26"
        width="384"
        height="248"
        rx="16"
        fill="var(--air-illus-card)"
        stroke="var(--air-illus-stroke-strong)"
        strokeWidth="1.5"
      />

      {/* Top Window Chrome */}
      <path
        d="M29 42C29 33.7157 35.7157 27 44 27H396C404.284 27 411 33.7157 411 42V56H29V42Z"
        fill="var(--air-illus-card-alt)"
      />
      <circle cx="48" cy="41.5" r="4" fill="var(--air-illus-accent)" />
      <circle cx="62" cy="41.5" r="4" fill="var(--air-illus-stroke-strong)" />
      <circle cx="76" cy="41.5" r="4" fill="var(--air-illus-stroke-strong)" />
      <rect x="164" y="36" width="112" height="11" rx="5.5" fill="var(--air-illus-card)" />

      {/* Left Code / Layer Panel */}
      <rect
        x="44"
        y="70"
        width="126"
        height="112"
        rx="10"
        fill="var(--air-illus-bg)"
        stroke="var(--air-illus-stroke)"
        strokeWidth="1"
      />
      <rect x="56" y="84" width="52" height="7" rx="3.5" fill="var(--air-illus-accent)" opacity="0.85" />
      <rect x="56" y="100" width="96" height="6" rx="3" fill="var(--air-illus-ink)" opacity="0.55" />
      <rect x="66" y="114" width="76" height="6" rx="3" fill="var(--air-illus-blue)" opacity="0.7" />
      <rect x="66" y="128" width="84" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.5" />
      <rect x="66" y="142" width="64" height="6" rx="3" fill="var(--air-illus-teal)" opacity="0.75" />
      <rect x="56" y="158" width="44" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.45" />

      {/* Right Stage Canvas */}
      <rect
        x="184"
        y="70"
        width="212"
        height="112"
        rx="10"
        fill="var(--air-illus-bg)"
        stroke="var(--air-illus-stroke)"
        strokeWidth="1"
      />
      {/* Motion Bezier Path */}
      <path
        d="M208 156 C244 82, 316 82, 368 134"
        stroke="var(--air-illus-accent)"
        strokeWidth="2.5"
        strokeDasharray="5 5"
      />
      <circle cx="208" cy="156" r="6" fill="var(--air-illus-blue)" />
      <circle cx="288" cy="106" r="14" fill="var(--air-illus-accent-soft)" />
      <circle cx="288" cy="106" r="7" fill="var(--air-illus-accent)" />
      <rect
        x="352"
        y="120"
        width="26"
        height="26"
        rx="7"
        fill="var(--air-illus-teal-soft)"
        stroke="var(--air-illus-teal)"
        strokeWidth="2"
      />

      {/* Bottom Timeline Track */}
      <rect
        x="44"
        y="196"
        width="352"
        height="64"
        rx="10"
        fill="var(--air-illus-bg)"
        stroke="var(--air-illus-stroke)"
        strokeWidth="1"
      />
      <rect x="56" y="210" width="96" height="10" rx="5" fill="var(--air-illus-blue-soft)" />
      <rect x="160" y="210" width="128" height="10" rx="5" fill="var(--air-illus-accent-soft)" />
      <rect x="296" y="210" width="84" height="10" rx="5" fill="var(--air-illus-teal-soft)" />

      <rect x="56" y="230" width="144" height="10" rx="5" fill="var(--air-illus-card-alt)" />
      <rect x="208" y="230" width="172" height="10" rx="5" fill="var(--air-illus-blue-soft)" />

      {/* Playhead */}
      <line x1="234" y1="196" x2="234" y2="260" stroke="var(--air-illus-accent)" strokeWidth="2" />
      <polygon points="228,196 240,196 234,205" fill="var(--air-illus-accent)" />
    </svg>
  );
}

export function LocalSimulatorIllustration() {
  return (
    <svg
      viewBox="0 0 440 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Fast local AIR Debug Launcher desktop and mobile simulator"
    >
      <rect width="440" height="300" rx="20" fill="var(--air-illus-bg)" />

      {/* Developer Terminal / IDE Window */}
      <rect
        x="26"
        y="34"
        width="256"
        height="214"
        rx="16"
        fill="var(--air-illus-card)"
        stroke="var(--air-illus-stroke-strong)"
        strokeWidth="1.5"
      />
      <path
        d="M27 50C27 41.7157 33.7157 35 42 35H266C274.284 35 281 41.7157 281 50V64H27V50Z"
        fill="var(--air-illus-card-alt)"
      />
      <circle cx="46" cy="49.5" r="4" fill="var(--air-illus-accent)" />
      <circle cx="60" cy="49.5" r="4" fill="var(--air-illus-stroke-strong)" />
      <circle cx="74" cy="49.5" r="4" fill="var(--air-illus-stroke-strong)" />

      {/* Code Lines */}
      <rect x="44" y="80" width="76" height="8" rx="4" fill="var(--air-illus-accent)" opacity="0.85" />
      <rect x="128" y="80" width="58" height="8" rx="4" fill="var(--air-illus-blue)" opacity="0.7" />
      <rect x="44" y="100" width="146" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.5" />
      <rect x="60" y="118" width="164" height="7" rx="3.5" fill="var(--air-illus-muted)" opacity="0.45" />
      <rect x="60" y="136" width="118" height="7" rx="3.5" fill="var(--air-illus-teal)" opacity="0.75" />
      <rect x="44" y="154" width="92" height="7" rx="3.5" fill="var(--air-illus-muted)" opacity="0.4" />

      {/* ADL Run Command Bar */}
      <rect
        x="42"
        y="182"
        width="224"
        height="48"
        rx="10"
        fill="var(--air-illus-bg)"
        stroke="var(--air-illus-stroke)"
        strokeWidth="1"
      />
      <circle cx="60" cy="206" r="6" fill="var(--air-illus-teal)" />
      <rect x="76" y="198" width="110" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.75" />
      <rect x="76" y="211" width="74" height="5" rx="2.5" fill="var(--air-illus-teal)" opacity="0.75" />

      {/* Fast Launch Arrow */}
      <path
        d="M282 146 H312"
        stroke="var(--air-illus-accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <polygon points="310,140 322,146 310,152" fill="var(--air-illus-accent)" />

      {/* Floating AIR Mobile Simulator Frame */}
      <g transform="translate(314 52)">
        <rect
          width="100"
          height="196"
          rx="22"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-accent)"
          strokeWidth="2"
        />
        <rect x="34" y="12" width="32" height="4" rx="2" fill="var(--air-illus-stroke-strong)" />
        <rect x="12" y="26" width="76" height="86" rx="12" fill="var(--air-illus-accent-soft)" />
        <polygon points="44,54 44,84 68,69" fill="var(--air-illus-accent)" />
        <rect x="12" y="124" width="76" height="10" rx="5" fill="var(--air-illus-ink)" opacity="0.7" />
        <rect x="12" y="142" width="52" height="8" rx="4" fill="var(--air-illus-muted)" opacity="0.45" />
        <rect x="12" y="160" width="76" height="18" rx="9" fill="var(--air-illus-teal-soft)" />
        <rect x="28" y="166" width="44" height="6" rx="3" fill="var(--air-illus-teal)" />
      </g>
    </svg>
  );
}

export function NativeExtensionsIllustration() {
  return (
    <svg
      viewBox="0 0 440 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="AIR Native Extensions bridging ActionScript with native OS capabilities"
    >
      <rect width="440" height="300" rx="20" fill="var(--air-illus-bg)" />

      {/* Left: ActionScript App Core */}
      <rect
        x="30"
        y="74"
        width="124"
        height="152"
        rx="16"
        fill="var(--air-illus-card)"
        stroke="var(--air-illus-accent)"
        strokeWidth="2"
      />
      <rect x="46" y="94" width="52" height="20" rx="6" fill="var(--air-illus-accent-soft)" />
      <rect x="54" y="101" width="36" height="6" rx="3" fill="var(--air-illus-accent)" />
      <rect x="46" y="128" width="92" height="8" rx="4" fill="var(--air-illus-ink)" opacity="0.7" />
      <rect x="46" y="144" width="74" height="7" rx="3.5" fill="var(--air-illus-muted)" opacity="0.45" />
      <rect x="46" y="160" width="84" height="7" rx="3.5" fill="var(--air-illus-muted)" opacity="0.4" />
      <rect x="46" y="182" width="92" height="24" rx="8" fill="var(--air-illus-bg)" />
      <circle cx="62" cy="194" r="5" fill="var(--air-illus-accent)" />
      <rect x="74" y="191" width="52" height="6" rx="3" fill="var(--air-illus-ink)" opacity="0.6" />

      {/* Center ANE Bridge Connector */}
      <path d="M154 150 H198" stroke="var(--air-illus-accent)" strokeWidth="2.5" />
      <rect
        x="194"
        y="122"
        width="56"
        height="56"
        rx="16"
        fill="var(--air-illus-accent)"
      />
      <path
        d="M214 142 L222 150 L214 158 M230 142 L222 150 L230 158"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Fan-out connectors to Native Platform APIs */}
      <path d="M250 138 C276 138, 276 74, 300 74" stroke="var(--air-illus-blue)" strokeWidth="2" />
      <path d="M250 150 H300" stroke="var(--air-illus-teal)" strokeWidth="2" />
      <path d="M250 162 C276 162, 276 226, 300 226" stroke="var(--air-illus-accent)" strokeWidth="2" />

      {/* Native Module 1 */}
      <g transform="translate(300 44)">
        <rect
          width="112"
          height="58"
          rx="12"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-stroke-strong)"
          strokeWidth="1.5"
        />
        <rect x="14" y="16" width="26" height="26" rx="8" fill="var(--air-illus-blue-soft)" />
        <circle cx="27" cy="29" r="6" fill="var(--air-illus-blue)" />
        <rect x="48" y="18" width="48" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.75" />
        <rect x="48" y="31" width="36" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.45" />
      </g>

      {/* Native Module 2 */}
      <g transform="translate(300 121)">
        <rect
          width="112"
          height="58"
          rx="12"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-stroke-strong)"
          strokeWidth="1.5"
        />
        <rect x="14" y="16" width="26" height="26" rx="8" fill="var(--air-illus-teal-soft)" />
        <rect x="21" y="23" width="12" height="12" rx="3" fill="var(--air-illus-teal)" />
        <rect x="48" y="18" width="52" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.75" />
        <rect x="48" y="31" width="38" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.45" />
      </g>

      {/* Native Module 3 */}
      <g transform="translate(300 198)">
        <rect
          width="112"
          height="58"
          rx="12"
          fill="var(--air-illus-card)"
          stroke="var(--air-illus-stroke-strong)"
          strokeWidth="1.5"
        />
        <rect x="14" y="16" width="26" height="26" rx="8" fill="var(--air-illus-accent-soft)" />
        <polygon points="27,22 34,35 20,35" fill="var(--air-illus-accent)" />
        <rect x="48" y="18" width="46" height="7" rx="3.5" fill="var(--air-illus-ink)" opacity="0.75" />
        <rect x="48" y="31" width="40" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.45" />
      </g>
    </svg>
  );
}

export function GuideIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3L4 7.5V16.5L12 21L20 16.5V7.5L12 3Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 12L20 7.5M12 12V21M12 12L4 7.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function TutorialsIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M10 9L15 11.5L10 14V9Z" fill="currentColor" />
      <path d="M8 21H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ReferenceIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 7L3 12L8 17M16 7L21 12L16 17M13.5 5L10.5 19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FastPillarIllustration() {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="90" cy="60" r="46" fill="var(--air-illus-accent-soft)" />
      <path
        d="M52 78 A42 42 0 1 1 128 78"
        stroke="var(--air-illus-stroke-strong)"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M52 78 A42 42 0 0 1 124 38"
        stroke="var(--air-illus-accent)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M90 66 L116 42"
        stroke="var(--air-illus-ink)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="90" cy="66" r="8" fill="var(--air-illus-accent)" />
      <rect x="64" y="88" width="52" height="8" rx="4" fill="var(--air-illus-blue)" opacity="0.85" />
    </svg>
  );
}

export function ProductivePillarIllustration() {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="90" cy="60" r="46" fill="var(--air-illus-blue-soft)" />
      <rect
        x="34"
        y="24"
        width="82"
        height="68"
        rx="12"
        fill="var(--air-illus-card)"
        stroke="var(--air-illus-stroke-strong)"
        strokeWidth="2"
      />
      <circle cx="48" cy="36" r="3" fill="var(--air-illus-accent)" />
      <circle cx="58" cy="36" r="3" fill="var(--air-illus-blue)" />
      <rect x="46" y="48" width="44" height="6" rx="3" fill="var(--air-illus-blue)" />
      <rect x="46" y="60" width="56" height="6" rx="3" fill="var(--air-illus-muted)" opacity="0.45" />
      <rect x="46" y="72" width="36" height="6" rx="3" fill="var(--air-illus-teal)" />
      <rect
        x="104"
        y="36"
        width="44"
        height="66"
        rx="11"
        fill="var(--air-illus-card)"
        stroke="var(--air-illus-accent)"
        strokeWidth="2"
      />
      <polygon points="122,58 122,74 134,66" fill="var(--air-illus-accent)" />
      <rect x="114" y="84" width="24" height="5" rx="2.5" fill="var(--air-illus-stroke-strong)" />
    </svg>
  );
}

export function FlexiblePillarIllustration() {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="90" cy="60" r="46" fill="var(--air-illus-teal-soft)" />
      <rect
        x="34"
        y="30"
        width="46"
        height="46"
        rx="12"
        fill="var(--air-illus-card)"
        stroke="var(--air-illus-teal)"
        strokeWidth="2"
      />
      <circle cx="57" cy="53" r="10" fill="var(--air-illus-teal)" opacity="0.85" />
      <rect
        x="100"
        y="24"
        width="46"
        height="34"
        rx="10"
        fill="var(--air-illus-card)"
        stroke="var(--air-illus-blue)"
        strokeWidth="2"
      />
      <rect x="110" y="38" width="26" height="6" rx="3" fill="var(--air-illus-blue)" />
      <rect
        x="100"
        y="66"
        width="46"
        height="34"
        rx="10"
        fill="var(--air-illus-card)"
        stroke="var(--air-illus-accent)"
        strokeWidth="2"
      />
      <rect x="110" y="80" width="26" height="6" rx="3" fill="var(--air-illus-accent)" />
      <path d="M80 50 L100 41" stroke="var(--air-illus-blue)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M80 58 L100 81" stroke="var(--air-illus-accent)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
