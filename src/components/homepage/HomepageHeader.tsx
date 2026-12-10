import React from 'react';
import Link from '@docusaurus/Link';
import styles from './HomepageHeader.module.css';

export default function HomepageHeader() {
  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroWash} aria-hidden="true" />
      <div className="container">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1 className={styles.heroTitle}>
              Build apps for{' '}
              <span className={styles.heroAccent}>any screen</span>
            </h1>
            <p className={styles.heroSubtitle}>
              AIR transforms your ActionScript codebase into fast, GPU-accelerated native
              apps and games for mobile, desktop, and TV - all from a single codebase.
            </p>
            <div className={styles.buttons}>
              <Link className={styles.primaryCta} to="/docs/basics/getting-started">
                Get started
              </Link>
              <Link className={styles.secondaryCta} to="/docs">
                Explore docs &rarr;
              </Link>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.artworkWrap}>
              <picture className="air-light-only">
                <source srcSet="/images/hero-airsdk-light.webp" type="image/webp" />
                <img
                  src="/images/hero-airsdk-light.jpg"
                  alt="Desktop monitor, mobile game, and tablet dashboard surrounding the AIR SDK logo"
                  width={1152}
                  height={864}
                  fetchPriority="high"
                  decoding="async"
                  className={styles.heroArtworkLight}
                />
              </picture>
              <picture className="air-dark-only">
                <source srcSet="/images/hero-airsdk.webp" type="image/webp" />
                <img
                  src="/images/hero-airsdk.jpg"
                  alt="Floating glass desktop, 3D game viewport, and smartphone surrounding the AIR SDK logo"
                  width={1152}
                  height={864}
                  decoding="async"
                  className={styles.heroArtworkDark}
                />
              </picture>
              <img
                src="/images/logo.svg"
                alt=""
                aria-hidden="true"
                width={148}
                height={148}
                className={styles.heroCenterLogo}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
