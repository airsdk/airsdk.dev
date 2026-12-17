import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {
  CrossPlatformIllustration,
  NativeExtensionsIllustration,
} from '@site/src/components/homepage/FeatureIllustrations';
import {
  AirArchitectureIllustration,
  GraphicsStageIllustration,
  ScoutWorkflowIllustration,
} from './FeaturesIllustrations';
import styles from './FeaturesPage.module.css';

interface PlatformItem {
  name: string;
  detail: string;
  icon: React.ReactNode;
}

interface SpotlightItem {
  id: string;
  eyebrow: string;
  accent: 'crimson' | 'sky' | 'teal';
  title: string;
  description: React.ReactNode;
  bullets: React.ReactNode[];
  illustration: React.ReactNode;
  primaryCta: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
  reverse?: boolean;
  tinted?: boolean;
}

interface CapabilityItem {
  title: string;
  description: string;
  accent: 'crimson' | 'sky' | 'teal';
  icon: React.ReactNode;
}

interface StackLayer {
  title: string;
  description: string;
  accent: 'crimson' | 'sky' | 'teal';
  icon: React.ReactNode;
}

function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.5 6.2L4.8 8.5L9.5 3.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const PLATFORMS: PlatformItem[] = [
  {
    name: 'iOS & iPadOS',
    detail: 'Native ARM64 IPAs, even built & packaged from Windows.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="6" y="2.5" width="12" height="19" rx="3" stroke="currentColor" strokeWidth="1.8" />
        <line x1="10" y1="18" x2="14" y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Android & Fire OS',
    detail: 'Signed 64-bit App Bundles (AAB) and APKs for Play & Amazon.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="5" y="9" width="14" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 9V7.5a4 4 0 0 1 8 0V9" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8.5 4.5L7 3M15.5 4.5L17 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Windows',
    detail: 'Native desktop executables & captive installers (x86 / x64).',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 20h8M12 16v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'macOS',
    detail: 'Universal Intel & Apple Silicon apps ready for notarisation.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="4.5" width="17" height="11.5" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M2 18.5h20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Linux',
    detail: 'x86_64 & ARM64 captive runtime desktop bundles.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" />
        <path d="M7.5 10l2.5 2-2.5 2M12 14h4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'TV & Big Screen',
    detail: 'Living-room experiences for Apple TV and Android TV.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="12.5" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 20h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

const SPOTLIGHTS: SpotlightItem[] = [
  {
    id: 'cross-platform',
    eyebrow: 'Cross-Platform Delivery',
    accent: 'crimson',
    title: 'Write once, ship natively everywhere',
    description:
      'Target the AIR runtime instead of rewriting your application for every operating system. Applications install and behave like native desktop and mobile apps with consistent rendering and interaction across devices.',
    bullets: [
      'Deploy to Windows, macOS, Linux, iOS, Android, Amazon Fire, and TV from one codebase.',
      'Build and deploy signed iOS apps directly on Windows without switching machines.',
      'Cut cross-platform QA time with predictable display, input, and layout behavior.',
      'Skip low-level OS boilerplate while still tapping native capabilities whenever you need them.',
    ],
    illustration: <CrossPlatformIllustration />,
    primaryCta: { label: 'Platform tutorials', to: '/docs/tutorials' },
    secondaryCta: { label: 'Runtime vs SDK', to: '/docs/runtime-vs-sdk' },
    reverse: false,
    tinted: false,
  },
  {
    id: 'graphics-apis',
    eyebrow: 'Graphics, Language & Rich APIs',
    accent: 'sky',
    title: 'GPU-accelerated rendering and expressive code',
    description:
      'Build crisp 2D/3D games and responsive UIs with strongly typed ActionScript 3.0 (or compile to AIR from Haxe), backed by hardware-accelerated Stage3D and a comprehensive standard library.',
    bullets: [
      <>
        Pair with free, battle-tested frameworks like{' '}
        <a href="https://gamua.com/starling/" target="_blank" rel="noopener noreferrer">
          Starling
        </a>{' '}
        (GPU engine) and{' '}
        <a
          href="https://feathersui.com/learn/as3-starling/getting-started/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Feathers UI
        </a>
        .
      </>,
      'Built-in APIs for vector & bitmap graphics, animation, rich text, audio, networking, and local storage.',
      'Pair directly with Adobe Animate for complex vector art, character rigs, and timeline animations.',
    ],
    illustration: <GraphicsStageIllustration />,
    primaryCta: { label: 'Explore API Reference', to: '/reference' },
    secondaryCta: {
      label: 'Display programming guide',
      to: '/docs/development/display/display-programming',
    },
    reverse: true,
    tinted: true,
  },
  {
    id: 'developer-workflow',
    eyebrow: 'Developer Experience',
    accent: 'teal',
    title: 'Fast iteration, live debugging, and deep profiling',
    description:
      'Move quickly from code edit to running build. Fast compile times, the local AIR Debug Launcher (ADL), and frame-level profiling keep your feedback loop tight.',
    bullets: [
      'Preview desktop and mobile screen profiles instantly in the local AIR desktop simulator.',
      'Debug live on physical devices over USB or Wi-Fi with breakpoints and variable inspection.',
      'Pinpoint frame drops, GPU bottlenecks, and memory allocations with Adobe Scout.',
      'Use your preferred free or commercial IDE: IntelliJ IDEA, VS Code, Moonshine, or Adobe Animate.',
    ],
    illustration: <ScoutWorkflowIllustration />,
    primaryCta: { label: 'Set up your editor', to: '/docs/basics/setup-an-editor' },
    secondaryCta: { label: 'Profile with Scout', to: '/docs/tools/development/scout/getting-started' },
    reverse: false,
    tinted: false,
  },
  {
    id: 'native-extensions',
    eyebrow: 'AIR Native Extensions (ANEs)',
    accent: 'crimson',
    title: 'Extend AIR with native OS SDKs',
    description:
      'Whenever an app needs platform APIs beyond the core runtime, AIR Native Extensions let you bridge ActionScript directly to Swift, Objective-C, Kotlin, Java, or C/C++.',
    bullets: [
      <>
        Drop in open-source or{' '}
        <a href="https://airnativeextensions.com" target="_blank" rel="noopener noreferrer">
          commercially maintained extensions
        </a>{' '}
        for in-app billing, push notifications, analytics, ads, social sharing, and app rating.
      </>,
      'Install extensions, manage dependencies, and generate app descriptors cleanly with apm.',
      'Reuse existing native C/C++ libraries for compute-intensive workloads.',
    ],
    illustration: <NativeExtensionsIllustration />,
    primaryCta: { label: 'Using Native Extensions', to: '/docs/building/using-native-extensions' },
    secondaryCta: { label: 'Install apm', to: '/docs/basics/install-apm' },
    reverse: true,
    tinted: true,
  },
];

const CAPABILITIES: CapabilityItem[] = [
  {
    title: '2D Vector & Stage3D GPU',
    description:
      'Hardware-accelerated 3D and 2D rendering alongside Flash’s classic resolution-independent vector engine.',
    accent: 'crimson',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: 'Audio, Video & Camera',
    description:
      'Low-latency sound mixing, hardware video playback, camera capture, and microphone input out of the box.',
    accent: 'sky',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <polygon points="6,4 19,12 6,20" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Networking & Secure Storage',
    description:
      'TCP/UDP sockets, TLS/HTTPS, embedded SQLite databases, and OS-backed Encrypted Local Storage.',
    accent: 'teal',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7" ry="3" stroke="currentColor" strokeWidth="1.8" />
        <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" stroke="currentColor" strokeWidth="1.8" />
        <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: 'Native Desktop Integration',
    description:
      'Full filesystem access, multi-window chrome, system tray icons, native menus, and drag-and-drop.',
    accent: 'crimson',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" />
        <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="6.5" cy="6.5" r="1" fill="currentColor" />
        <circle cx="9.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Background Workers',
    description:
      'Offload heavy parsing, asset decoding, or physics to concurrent ActionScript Workers without dropping frames.',
    accent: 'sky',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Modern Packaging & Tooling',
    description:
      'Manage SDK updates via AIR SDK Manager and resolve ANE/SWC packages automatically with apm.',
    accent: 'teal',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2l9 5-9 5-9-5 9-5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M3 12l9 5 9-5M3 17l9 5 9-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const STACK_LAYERS: StackLayer[] = [
  {
    title: 'AIR Runtime & Framework APIs',
    description:
      'OS-level APIs provided directly by the AIR runtime, including windows, filesystems, Stage3D GPU rendering, audio, networking, and local databases.',
    accent: 'crimson',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'ActionScript 3.0, Flex & Community Frameworks',
    description:
      'Build SWF-based desktop, mobile, and TV apps with ActionScript 3.0, Adobe Flex, and popular libraries like Starling and Feathers UI.',
    accent: 'sky',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8 7L3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  // {
  //   title: 'HTML, CSS & JavaScript',
  //   description:
  //     'Desktop AIR applications can also be authored using HTML, CSS, JavaScript, and Ajax to bring web workflows cleanly to desktop.',
  //   accent: 'sky',
  //   icon: (
  //     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
  //       <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
  //       <path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" stroke="currentColor" strokeWidth="1.8" />
  //     </svg>
  //   ),
  // },
  {
    title: 'AIR Native Extensions (ANEs)',
    description:
      'Expose platform-specific native SDKs, legacy C/C++ libraries, and high-performance native code directly through clean ActionScript APIs.',
    accent: 'teal',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2v6m0 8v6M4.93 4.93l4.24 4.24m5.66 5.66l4.24 4.24M2 12h6m8 0h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function FeaturesPage() {
  return (
    <div className={styles.featuresRoot}>
      {/* Supported Platforms Strip */}
      <section aria-labelledby="features-platforms-heading">
        <div className={styles.sectionHeader}>
          <span className={clsx(styles.sectionEyebrow, styles.accent_crimson)}>
            Target Platforms
          </span>
          <h2 id="features-platforms-heading" className={styles.sectionTitle}>
            One codebase across mobile, desktop, and TV
          </h2>
          <p className={styles.sectionLead}>
            Package native binaries and app-store bundles tailored to each platform while
            sharing your core application logic and visual assets.
          </p>
        </div>

        <div className={styles.platformGrid}>
          {PLATFORMS.map((platform) => (
            <div key={platform.name} className={styles.platformCard}>
              <div className={styles.platformIconWrap}>{platform.icon}</div>
              <div>
                <h3 className={styles.platformName}>{platform.name}</h3>
                <p className={styles.platformDetail}>{platform.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Frameworks & APIs Architecture Section */}
      <section className={styles.archCard} aria-labelledby="features-frameworks-heading">
        <div>
          <div className={styles.illustrationFrame}>
            <AirArchitectureIllustration />
          </div>
        </div>

        <div>
          <span className={clsx(styles.sectionEyebrow, styles.accent_crimson)}>
            Frameworks &amp; APIs
          </span>
          <h2 id="features-frameworks-heading" className={styles.sectionTitle}>
            Work in the environments you know best
          </h2>
          <p className={styles.sectionLead}>
            AIR gives you creative control across desktop, mobile, and TV by combining
            proven application frameworks, rich runtime APIs, and native platform bridges
            under one unified runtime.
          </p>

          <ul className={styles.stackList}>
            {STACK_LAYERS.map((layer) => (
              <li key={layer.title} className={styles.stackItem}>
                <span className={clsx(styles.stackBadge, styles[`badge_${layer.accent}`])}>
                  {layer.icon}
                </span>
                <div>
                  <h3 className={styles.stackItemTitle}>{layer.title}</h3>
                  <p className={styles.stackItemDesc}>{layer.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Editorial Feature Spotlights */}
      <section className={styles.spotlightsStack} aria-label="Core feature highlights">
        {SPOTLIGHTS.map((item) => (
          <article
            key={item.id}
            id={item.id}
            className={clsx(
              styles.spotlightCard,
              item.tinted && styles.spotlightTinted,
              item.reverse && styles.spotlightReverse
            )}
          >
            <div className={styles.spotlightVisual}>
              <div className={styles.illustrationFrame}>{item.illustration}</div>
            </div>

            <div className={styles.spotlightBody}>
              <span className={clsx(styles.sectionEyebrow, styles[`accent_${item.accent}`])}>
                {item.eyebrow}
              </span>
              <h2 className={styles.spotlightTitle}>{item.title}</h2>
              <p className={styles.spotlightDesc}>{item.description}</p>
              <ul className={styles.bulletList}>
                {item.bullets.map((bullet, idx) => (
                  <li key={idx} className={styles.bulletItem}>
                    <span
                      className={clsx(
                        styles.bulletDot,
                        item.accent === 'sky' && styles.bulletDot_sky,
                        item.accent === 'teal' && styles.bulletDot_teal
                      )}
                      aria-hidden="true"
                    >
                      <CheckIcon />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className={styles.spotlightLinks}>
                <Link
                  className="button button--outline button--primary button--sm"
                  to={item.primaryCta.to}
                >
                  {item.primaryCta.label}
                </Link>
                {item.secondaryCta && (
                  <Link className={styles.inlineLink} to={item.secondaryCta.to}>
                    {item.secondaryCta.label} &rarr;
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Rich Runtime Capabilities Bento Grid */}
      <section aria-labelledby="features-capabilities-heading">
        <div className={styles.sectionHeader}>
          <span className={clsx(styles.sectionEyebrow, styles.accent_sky)}>
            Built-in Capabilities
          </span>
          <h2 id="features-capabilities-heading" className={styles.sectionTitle}>
            A batteries-included runtime API
          </h2>
          <p className={styles.sectionLead}>
            From hardware-accelerated shaders to local SQLite databases and background
            threads, AIR ships with a deep standard library ready on day one.
          </p>
        </div>

        <div className={styles.bentoGrid}>
          {CAPABILITIES.map((cap) => (
            <div key={cap.title} className={styles.bentoCard}>
              <div className={clsx(styles.bentoIcon, styles[`bentoIcon_${cap.accent}`])}>
                {cap.icon}
              </div>
              <h3 className={styles.bentoTitle}>{cap.title}</h3>
              <p className={styles.bentoDesc}>{cap.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mature & Free Environment */}
      <section aria-labelledby="features-ecosystem-heading">
        <div className={styles.sectionHeader}>
          <span className={clsx(styles.sectionEyebrow, styles.accent_teal)}>
            Ecosystem & Licensing
          </span>
          <h2 id="features-ecosystem-heading" className={styles.sectionTitle}>
            Mature, actively maintained, and free to start
          </h2>
        </div>

        <div className={styles.licensingGrid}>
          <div className={styles.licensingCard}>
            <h3 className={styles.licensingTitle}>Battle-tested since 2008</h3>
            <p className={styles.licensingDesc}>
              Originally released by Adobe and used in thousands of commercial games,
              creative apps, and enterprise deployments worldwide, AIR is actively
              maintained and regularly updated by Wipro to stay aligned with the latest
              iOS, Android, macOS, Windows, and Linux requirements.
            </p>
            <div className={styles.licensingMeta}>
              <Link to="/news">Latest release notes &rarr;</Link>
              <Link to="/community">Join the community &rarr;</Link>
            </div>
          </div>

          <div className={styles.licensingCard}>
            <h3 className={styles.licensingTitle}>Free tier &amp; commercial options</h3>
            <p className={styles.licensingDesc}>
              Develop and ship your applications completely free on the standard tier
              (which displays an AIR splash screen on startup). When you are ready to
              remove the splash screen, target Linux, or access direct engineering
              support, straightforward commercial tiers are available.
            </p>
            <div className={styles.licensingMeta}>
              <a
                href="https://airsdk.wxlift.com/pricing"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Wipro pricing tiers &rarr;
              </a>
              <Link to="/docs/runtime-vs-sdk">Runtime vs SDK &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className={styles.ctaBanner} aria-labelledby="features-cta-heading">
        <div className={styles.ctaGeometric} aria-hidden="true" />
        <div className={styles.ctaContent}>
          <h2 id="features-cta-heading" className={styles.ctaTitle}>
            Ready to build with the AIR SDK?
          </h2>
          <p className={styles.ctaSubtitle}>
            Install the SDK in minutes with AIR SDK Manager, explore step-by-step
            platform guides, or see real production apps shipped by the community.
          </p>
          <div className={styles.ctaActions}>
            <Link className={styles.ctaWhitePill} to="/docs/basics/getting-started">
              Install the SDK
            </Link>
            <Link className={styles.ctaWhiteLink} to="/showcase">
              See apps built with AIR &rarr;
            </Link>
            <Link className={styles.ctaWhiteLink} to="/community">
              Join the community &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
