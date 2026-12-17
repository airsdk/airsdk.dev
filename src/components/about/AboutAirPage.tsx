import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './AboutAirPage.module.css';

interface PortalCard {
  title: string;
  description: string;
  to: string;
  cta: string;
  accent: 'crimson' | 'sky' | 'teal';
  icon: React.ReactNode;
}

interface QuickGuide {
  title: string;
  category: string;
  description: string;
  to: string;
}

const PORTAL_SECTIONS: PortalCard[] = [
  {
    title: 'Basics & Getting Started',
    description:
      'Install the AIR SDK on macOS, Windows, or Linux, configure your editor, install apm, and create your first app.',
    to: '/docs/basics/getting-started',
    cta: 'Start with Basics',
    accent: 'crimson',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <polygon points="6,4 19,12 6,20" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Platform Tutorials',
    description:
      'Step-by-step walkthroughs for Android App Bundles, iOS code signing, desktop installers, and platform features.',
    to: '/docs/tutorials',
    cta: 'Browse tutorials',
    accent: 'sky',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 21h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "ActionScript Developer's Guide",
    description:
      'In-depth documentation covering display programming, text, networking, files, rich media, security, and core AS3 classes.',
    to: '/docs/development',
    cta: 'Read developer guides',
    accent: 'teal',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 7h8M8 11h8M8 15h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Building & Packaging',
    description:
      'Reference guides for ADT, ADL, ActionScript compilers, application descriptor XML files, signing, and Native Extensions.',
    to: '/docs/building/air-developer-tool',
    cta: 'Explore build docs',
    accent: 'crimson',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2l9 5-9 5-9-5 9-5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M3 12l9 5 9-5M3 17l9 5 9-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Tools & Profiling',
    description:
      'Learn how to profile CPU, memory, and GPU frames with Adobe Scout, automate builds, and inspect runtime telemetry.',
    to: '/docs/tools',
    cta: 'Explore tools',
    accent: 'sky',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 19h16M7 15v-4M12 15V7M17 15v-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'ActionScript 3.0 Reference',
    description:
      'Searchable class, package, method, property, and event API reference for ActionScript 3.0 and the AIR runtime.',
    to: '/reference',
    cta: 'Open API reference',
    accent: 'teal',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8 7L3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const QUICK_GUIDES: QuickGuide[] = [
  {
    category: 'Setup',
    title: 'Install on macOS, Windows, or Linux',
    description: 'Download the AIR SDK Manager or configure the SDK manually for your OS.',
    to: '/docs/basics/getting-started',
  },
  {
    category: 'Workflow',
    title: 'Set up an Editor',
    description: 'Configure IntelliJ IDEA, VS Code, Moonshine, or Adobe Animate for AIR development.',
    to: '/docs/basics/setup-an-editor',
  },
  {
    category: 'Configuration',
    title: 'Application Descriptor Files',
    description: 'Understand the XML manifest that controls permissions, icons, profiles, and target settings.',
    to: '/docs/building/application-descriptor-files/introduction',
  },
  {
    category: 'Extensions',
    title: 'Using Native Extensions (ANEs)',
    description: 'Add native platform libraries and manage dependencies cleanly in your project.',
    to: '/docs/building/using-native-extensions',
  },
  {
    category: 'Debugging',
    title: 'AIR Debug Launcher (ADL)',
    description: 'Run and simulate SWF or HTML AIR applications locally without packaging.',
    to: '/docs/building/air-debug-launcher',
  },
  {
    category: 'Performance',
    title: 'Profiling with Adobe Scout',
    description: 'Capture live frame budgets, ActionScript timings, and memory allocations.',
    to: '/docs/tools/development/scout/getting-started',
  },
];

export default function AboutAirPage() {
  return (
    <div className={styles.aboutRoot}>
      {/* Hero Banner */}
      <header className={styles.heroCard}>
        <div className={styles.heroWash} aria-hidden="true" />
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <span className={styles.heroPill}>Documentation Portal</span>
            <h1 className={styles.heroTitle}>
              <span className={styles.heroAccent}>AIR SDK</span> Documentation
            </h1>
            <p className={styles.heroSubtitle}>
              Welcome to the developer documentation portal for Adobe&reg; AIR&reg;. Find
              everything you need to install the SDK, learn ActionScript 3.0, package apps
              for desktop and mobile, and look up runtime APIs.
            </p>
            <div className={styles.heroActions}>
              <Link className="button button--primary" to="/docs/basics/getting-started">
                Get started
              </Link>
              <Link className="button button--outline button--primary" to="/reference">
                API Reference &rarr;
              </Link>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <picture className="air-light-only">
              <source srcSet="/images/about-air-hero-light.webp" type="image/webp" />
              <img
                src="/images/about-air-hero-light.jpg"
                alt="Layered isometric AIR runtime architecture connecting desktop, mobile, and native extension modules"
                width={1152}
                height={864}
                fetchPriority="high"
                decoding="async"
                className={styles.heroArtworkLight}
              />
            </picture>
            <picture className="air-dark-only">
              <source srcSet="/images/about-air-hero-dark.webp" type="image/webp" />
              <img
                src="/images/about-air-hero-dark.jpg"
                alt="Dark frosted-glass layered AIR runtime architecture with luminous crimson, sky-blue, and teal connections to desktop and mobile views"
                width={1152}
                height={864}
                decoding="async"
                className={styles.heroArtworkDark}
              />
            </picture>
          </div>
        </div>
      </header>

      {/* Quick Path Split: Developer SDK vs End-User Runtime */}
      <section className={styles.pathGrid} aria-label="Choose your starting point">
        <Link to="/docs/basics/getting-started" className={styles.pathCard}>
          <span className={clsx(styles.pathEyebrow, styles.accent_crimson)}>
            For Developers
          </span>
          <h2 className={styles.pathTitle}>New to building with AIR?</h2>
          <p className={styles.pathDesc}>
            Follow the Getting Started guide to install the AIR SDK, set up your IDE, and
            run your first cross-platform application.
          </p>
          <span className={styles.pathAction}>Install the AIR SDK &rarr;</span>
        </Link>

        <Link to="/docs/runtime-vs-sdk" className={styles.pathCard}>
          <span className={clsx(styles.pathEyebrow, styles.accent_sky)}>
            For End Users
          </span>
          <h2 className={styles.pathTitle}>
            Just trying to open a <code>.air</code> file?
          </h2>
          <p className={styles.pathDesc}>
            You only need the shared Adobe AIR Runtime, not the developer SDK. Find direct
            Windows and macOS runtime installers and troubleshooting tips.
          </p>
          <span className={styles.pathAction}>See Runtime vs SDK &rarr;</span>
        </Link>
      </section>

      {/* Documentation Portal Map */}
      <section aria-labelledby="about-portal-heading">
        <div className={styles.sectionHeader}>
          <span className={clsx(styles.sectionEyebrow, styles.accent_crimson)}>
            How the Docs Are Organized
          </span>
          <h2 id="about-portal-heading" className={styles.sectionTitle}>
            Browse by documentation section
          </h2>
          <p className={styles.sectionLead}>
            Use the sidebar or jump straight into any section below, from first-time setup
            and platform tutorials to compiler flags and API reference docs.
          </p>
        </div>

        <div className={styles.portalGrid}>
          {PORTAL_SECTIONS.map((card) => (
            <Link key={card.title} to={card.to} className={styles.portalCard}>
              <div className={clsx(styles.portalIcon, styles[`badge_${card.accent}`])}>
                {card.icon}
              </div>
              <h3 className={styles.portalTitle}>{card.title}</h3>
              <p className={styles.portalDesc}>{card.description}</p>
              <span className={styles.portalArrow}>{card.cta} &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Starting Points */}
      <section className={styles.guidesSection} aria-labelledby="about-guides-heading">
        <div className={styles.sectionHeader}>
          <span className={clsx(styles.sectionEyebrow, styles.accent_sky)}>
            Popular Guides
          </span>
          <h2 id="about-guides-heading" className={styles.sectionTitle}>
            Jump right into common tasks
          </h2>
          <p className={styles.sectionLead}>
            Frequently visited pages covering setup, packaging, debugging, and profiling.
          </p>
        </div>

        <div className={styles.guidesGrid}>
          {QUICK_GUIDES.map((guide) => (
            <Link key={guide.title} to={guide.to} className={styles.guideItem}>
              <span className={styles.guideCategory}>{guide.category}</span>
              <h3 className={styles.guideTitle}>{guide.title}</h3>
              <p className={styles.guideDesc}>{guide.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className={styles.ctaBanner} aria-labelledby="about-cta-heading">
        <div className={styles.ctaGeometric} aria-hidden="true" />
        <div className={styles.ctaContent}>
          <h2 id="about-cta-heading" className={styles.ctaTitle}>
            Want an overview of AIR capabilities?
          </h2>
          <p className={styles.ctaSubtitle}>
            Explore the Features page for a visual tour of AIR's architecture, platforms,
            and frameworks, or join fellow developers in the community.
          </p>
          <div className={styles.ctaActions}>
            <Link className={styles.ctaWhitePill} to="/features">
              Explore Features
            </Link>
            <Link className={styles.ctaWhiteLink} to="/community">
              Join the community &rarr;
            </Link>
            <Link className={styles.ctaWhiteLink} to="/showcase">
              Browse Showcase &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
