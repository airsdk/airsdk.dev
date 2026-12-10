import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Image from '@theme/IdealImage';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import HomepageCodeBlock from '@site/src/components/homepage/HomepageCodeBlock';
import HomepageFeature from '@site/src/components/homepage/HomepageFeature';
import HomepageHeader from '@site/src/components/homepage/HomepageHeader';
import {
  CrossPlatformIllustration,
  MatureEnvironmentIllustration,
  LocalSimulatorIllustration,
  NativeExtensionsIllustration,
  FastPillarIllustration,
  ProductivePillarIllustration,
  FlexiblePillarIllustration,
} from '@site/src/components/homepage/FeatureIllustrations';
import { SortedApplications } from '@site/src/data/applications';
import styles from './index.module.css';

const Pillars = [
  {
    title: 'Fast',
    illustration: <FastPillarIllustration />,
    description:
      'AIR compiles cleanly to native ARM and desktop binaries with GPU-accelerated Stage3D rendering for silky 60fps games and apps.',
  },
  {
    title: 'Productive',
    illustration: <ProductivePillarIllustration />,
    description:
      'Iterate quickly with the local AIR Debug Launcher (ADL), tight Adobe Animate asset workflows, and full profiling in Adobe Scout.',
  },
  {
    title: 'Flexible',
    illustration: <FlexiblePillarIllustration />,
    description:
      'Target iOS, Android, Windows, macOS, Linux, and TV from one ActionScript codebase - extended directly with Native Extensions (ANEs).',
  },
];

const FeatureSpotlights = [
  {
    eyebrow: 'Multi-Platform',
    accent: 'crimson' as const,
    title: 'Reach users on every screen',
    illustration: <CrossPlatformIllustration />,
    description:
      'Deploy to mobile, desktop, and television from a single ActionScript 3.0 codebase. Package signed IPAs, Android App Bundles (AAB), macOS PKG installers, and Windows executables without rewriting your app for each store.',
    ctaLabel: 'See platform guides',
    ctaUrl: '/docs/tutorials',
    secondaryLabel: 'Supported features',
    secondaryUrl: '/docs/features',
    reverse: false,
    tinted: true,
  },
  {
    eyebrow: 'Developer Experience',
    accent: 'sky' as const,
    title: 'Transform your workflow',
    illustration: <LocalSimulatorIllustration />,
    description:
      'Run and debug locally in seconds with the AIR Debug Launcher (ADL) instead of waiting on heavyweight emulators. Manage SDK releases effortlessly with AIR SDK Manager and inspect frame timings with Adobe Scout.',
    ctaLabel: 'Install AIR SDK Manager',
    ctaUrl: '/docs/basics/getting-started',
    secondaryLabel: 'Set up your editor',
    secondaryUrl: '/docs/basics/setup-an-editor',
    reverse: true,
    tinted: false,
  },
  {
    eyebrow: 'Native Extensions',
    accent: 'teal' as const,
    title: 'Unlock native platform power',
    illustration: <NativeExtensionsIllustration />,
    description:
      'Bridge ActionScript directly to Swift, Objective-C, Kotlin, Java, or C/C++ with AIR Native Extensions (ANEs). Integrate in-app billing, push notifications, AR, and native OS capabilities - and install packages cleanly with apm.',
    ctaLabel: 'Learn about ANEs',
    ctaUrl: '/docs/building/using-native-extensions',
    secondaryLabel: 'Install apm',
    secondaryUrl: '/docs/basics/install-apm',
    reverse: false,
    tinted: true,
  },
  {
    eyebrow: 'Mature Ecosystem',
    accent: 'crimson' as const,
    title: 'Proven creative & game tooling',
    illustration: <MatureEnvironmentIllustration />,
    description:
      'Built on years of production shipping, AIR pairs seamlessly with Adobe Animate for vector animations and rich timelines alongside modern IDEs like IntelliJ IDEA, VS Code, and Moonshine - backed by libraries like Starling and Feathers.',
    ctaLabel: 'Explore the docs',
    ctaUrl: '/docs',
    secondaryLabel: 'Join the community',
    secondaryUrl: '/community',
    reverse: true,
    tinted: false,
  },
];

const FeaturedApps = SortedApplications.slice(0, 3);

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout description={siteConfig.tagline}>
      <HomepageHeader />

      <main>
        {/* Flutter.dev-style 3-column Fast / Productive / Flexible pillar row */}
        <section className={styles.pillarsSection} aria-label="Core pillars">
          <div className="container">
            <div className={styles.pillarsGrid}>
              {Pillars.map((pillar) => (
                <div key={pillar.title} className={styles.pillarItem}>
                  <div className={styles.pillarIllustration}>{pillar.illustration}</div>
                  <h2 className={styles.pillarTitle}>{pillar.title}</h2>
                  <p className={styles.pillarDescription}>{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Full-bleed alternating editorial feature spotlights */}
        {FeatureSpotlights.map((spotlight) => (
          <HomepageFeature key={spotlight.title} {...spotlight} />
        ))}

        {/* ActionScript 3.0 Interactive Code Preview Band */}
        <section className={styles.codeBand}>
          <div className="container">
            <HomepageCodeBlock />
          </div>
        </section>

        {/* Built with AIR - Production Showcase Strip */}
        <section className={styles.showcaseSection}>
          <div className="container">
            <div className={styles.showcaseHeaderRow}>
              <div>
                <span className={styles.showcaseEyebrow}>Showcase</span>
                <h2 className={styles.showcaseTitle}>Built with AIR</h2>
                <p className={styles.showcaseSubtitle}>
                  See production games, creative apps, and developer tools shipped across
                  app stores and desktops with the AIR SDK.
                </p>
              </div>
              <Link className="button button--outline button--primary" to="/showcase">
                See all apps &rarr;
              </Link>
            </div>

            <div className={styles.showcaseGrid}>
              {FeaturedApps.map((app) => (
                <Link key={app.title} to="/showcase" className={styles.showcaseMiniCard}>
                  <div className={styles.showcaseMiniImage}>
                    <Image img={app.preview} alt={app.title} />
                  </div>
                  <div className={styles.showcaseMiniBody}>
                    <h3 className={styles.showcaseMiniTitle}>{app.title}</h3>
                    <p className={styles.showcaseMiniDesc}>{app.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Iconic flutter.dev-style Color-Block Get Started CTA */}
        <section className={styles.ctaBandSection}>
          <div className="container">
            <div className={styles.ctaCard}>
              <div className={styles.ctaGeometric} aria-hidden="true" />
              <div className={styles.ctaContent}>
                <h2 className={styles.ctaTitle}>Get started</h2>
                <p className={styles.ctaSubtitle}>
                  Instant access to the AIR SDK Manager, step-by-step documentation, API
                  reference, and the global AIR developer community.
                </p>
                <div className={styles.ctaActions}>
                  <Link className={styles.ctaWhitePill} to="/docs/basics/getting-started">
                    Install
                  </Link>
                  <Link className={styles.ctaWhiteLink} to="/docs">
                    Read the docs &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
