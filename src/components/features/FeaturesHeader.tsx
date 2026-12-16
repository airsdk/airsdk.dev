import React from 'react';
import Link from '@docusaurus/Link';
import styles from './FeaturesHeader.module.css';

export default function FeaturesHeader() {
  return (
    <header className={styles.featuresHeader}>
      <div className={styles.headerWash} aria-hidden="true" />
      <div className="container">
        <div className={styles.headerInner}>
          <div className={styles.headerCopy}>
            <span className={styles.eyebrow}>Platform Features</span>
            <h1 className={styles.title}>
              Built for <span className={styles.titleAccent}>every screen</span>, ready for
              production
            </h1>
            <p className={styles.description}>
              Discover why studios and indie developers rely on the AIR SDK, combining
              GPU-accelerated rendering, fast local iteration, and native platform
              extensibility from a single codebase.
            </p>
            <div className={styles.buttons}>
              <Link className={styles.primaryCta} to="/docs/basics/getting-started">
                Get started
              </Link>
              <Link className={styles.secondaryCta} to="/showcase">
                Explore Showcase &rarr;
              </Link>
            </div>
          </div>

          <div className={styles.headerVisual}>
            <div className={styles.artworkWrap}>
              <picture className="air-light-only">
                <source srcSet="/images/features-hero-light.webp" type="image/webp" />
                <img
                  src="/images/features-hero-light.jpg"
                  alt="Desktop monitor, modular native extension blocks, performance profiler card, and mobile game preview representing AIR SDK features"
                  width={1152}
                  height={864}
                  fetchPriority="high"
                  decoding="async"
                  className={styles.artworkLight}
                />
              </picture>
              <picture className="air-dark-only">
                <source srcSet="/images/features-hero-dark.webp" type="image/webp" />
                <img
                  src="/images/features-hero-dark.jpg"
                  alt="Dark frosted-glass 3D stage viewport, telemetry profiler, interlocking native extension blocks, and mobile app UI connected by glowing light ribbons"
                  width={1152}
                  height={864}
                  decoding="async"
                  className={styles.artworkDark}
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
