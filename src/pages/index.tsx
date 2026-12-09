import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import HomepageCodeBlock from '@site/src/components/homepage/HomepageCodeBlock';
import HomepageFeature from '@site/src/components/homepage/HomepageFeature';
import HomepageHeader from '@site/src/components/homepage/HomepageHeader';
import HomepageLink from '@site/src/components/homepage/HomepageLink';
import {
  CrossPlatformIllustration,
  MatureEnvironmentIllustration,
  LocalSimulatorIllustration,
  NativeExtensionsIllustration,
  GuideIcon,
  TutorialsIcon,
  ReferenceIcon,
} from '@site/src/components/homepage/FeatureIllustrations';
import styles from './index.module.css';

const FeatureList = [
  {
    eyebrow: 'Single Codebase',
    title: 'True Cross-Platform Delivery',
    illustration: <CrossPlatformIllustration />,
    description: (
      <>
        AIR lets you build, package, and ship hardware-accelerated games and applications
        for iOS, Android, Windows, macOS, and Linux from one shared ActionScript 3.0
        codebase—cutting maintenance overhead without compromising native distribution.
      </>
    ),
    highlights: [
      'Package native installers, IPAs, and Android App Bundles (AAB)',
      'GPU-accelerated Stage3D, Starling, and crisp vector rendering',
    ],
  },
  {
    eyebrow: 'Battle-Tested Ecosystem',
    title: 'Mature Environment & Creative Workflow',
    illustration: <MatureEnvironmentIllustration />,
    description: (
      <>
        With years of production apps and games behind it, AIR pairs a rich library
        ecosystem with seamless animation and visual tooling such as Adobe Animate,
        IntelliJ IDEA, Visual Studio Code, and Moonshine IDE.
      </>
    ),
    highlights: [
      'Tight integration with timeline animation and vector asset pipelines',
      'Extensive community libraries, frameworks, and guides',
    ],
  },
  {
    eyebrow: 'Fast Iteration',
    title: 'Develop & Debug Locally',
    illustration: <LocalSimulatorIllustration />,
    description: (
      <>
        Launch and inspect your application instantly using the local AIR Debug Launcher
        (ADL) simulator—giving you rapid edit-compile-test loops without waiting on heavy
        device emulators or repeated mobile deploys.
      </>
    ),
    highlights: [
      'Instant desktop and simulated mobile screen testing via ADL',
      'Deep frame and memory profiling with Adobe Scout',
    ],
  },
  {
    eyebrow: 'Extensible Architecture',
    title: 'Native Extensions (ANEs)',
    illustration: <NativeExtensionsIllustration />,
    description: (
      <>
        Need platform-specific SDKs or low-level performance? AIR Native Extensions bridge
        ActionScript directly to native Swift/Objective-C, Kotlin/Java, and C/C++ APIs—from
        in-app purchases and notifications to hardware sensors.
      </>
    ),
    highlights: [
      'Direct access to native iOS, Android, Windows, and macOS APIs',
      'Manage dependencies cleanly with AIR Package Manager (apm)',
    ],
  },
];

const LinksList = [
  {
    title: "Beginner's Guide",
    icon: <GuideIcon />,
    description: 'Install AIR SDK Manager, configure your IDE, and run your first app.',
    link: '/docs/basics/getting-started',
    ctaLabel: 'Start building',
  },
  {
    title: 'Tutorials',
    icon: <TutorialsIcon />,
    description: 'Step-by-step platform guides for iOS, Android, macOS, and Windows packaging.',
    link: '/docs/tutorials',
    ctaLabel: 'Browse tutorials',
  },
  {
    title: 'API Reference',
    icon: <ReferenceIcon />,
    description: 'Complete ActionScript 3.0 & AIR Runtime class documentation.',
    link: '/reference',
    ctaLabel: 'Read ASDocs',
  },
];

const HelloWorldExample = {
  title: 'Clean, Expressive ActionScript 3.0',
  description: (
    <>
      Create a display-list application in seconds. This example extends{' '}
      <code>Sprite</code> and attaches a <code>TextField</code> to render{' '}
      &ldquo;Hello World!&rdquo; across desktop and mobile targets with identical code.
    </>
  ),
  language: 'actionscript',
  codesrc: 'MyApp.as',
  code: `package
{
    import flash.display.Sprite;
    import flash.text.TextField;

    public class MyApp extends Sprite
    {
        private var textField:TextField;

        public function MyApp():void
        {
            textField = new TextField();
            textField.text = "Hello World!";
            addChild(textField);
        }
    }
}`,
};

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout description={siteConfig.tagline}>
      <HomepageHeader />

      <main className={styles.mainContent}>
        {/* Quick Start Resource Cards */}
        <section className={styles.quickLinksSection} aria-label="Quick start resources">
          <div className="container">
            <div className={styles.quickLinksGrid}>
              {LinksList.map((item) => (
                <HomepageLink key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section className={styles.featuresSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEyebrow}>Why AIR SDK</span>
              <h2 className={styles.sectionTitle}>
                Everything you need to build &amp; ship cross-platform apps
              </h2>
              <p className={styles.sectionSubtitle}>
                From indie games to enterprise desktop utilities, AIR combines native
                packaging, GPU graphics, and fast developer workflows.
              </p>
            </div>
            <div>
              {FeatureList.map((props, idx) => (
                <HomepageFeature key={props.title} reverse={idx % 2 === 1} {...props} />
              ))}
            </div>
          </div>
        </section>

        {/* ActionScript Spotlight */}
        <section className={styles.codeSection}>
          <div className="container">
            <HomepageCodeBlock {...HelloWorldExample} />
          </div>
        </section>

        {/* Closing CTA Band */}
        <section className={styles.ctaBandSection}>
          <div className="container">
            <div className={styles.ctaBand}>
              <div className={styles.ctaBandCopy}>
                <h2 className={styles.ctaBandTitle}>Ready to start building with AIR?</h2>
                <p className={styles.ctaBandText}>
                  Download the AIR SDK Manager to stay up to date with the latest HARMAN
                  AIR releases, or connect with developers in the AIR community.
                </p>
              </div>
              <div className={styles.ctaBandActions}>
                <Link className={styles.ctaBandPrimary} to="/docs/basics/getting-started">
                  Install AIR SDK &rarr;
                </Link>
                <Link className={styles.ctaBandSecondary} to="/community">
                  Join Community
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
