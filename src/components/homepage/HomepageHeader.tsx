import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Link from '@docusaurus/Link';
import styles from './HomepageHeader.module.css';

const PLATFORMS = ['iOS', 'Android', 'Windows', 'macOS', 'Linux'];

export default function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroAtmosphere} aria-hidden="true" />
      <div className={styles.heroGrid} aria-hidden="true" />
      <div className="container">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className={styles.heroBadge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              Cross-Platform Runtime &amp; ActionScript SDK
            </div>
            <h1 className={styles.heroTitle}>
              Build once. Ship everywhere with{' '}
              <span className={styles.heroTitleAccent}>{siteConfig.title}</span>
            </h1>
            <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>

            <div className={styles.buttons}>
              <Link className={styles.primaryCta} to="/docs/basics/getting-started">
                Get Started
                <span className={styles.ctaArrow} aria-hidden="true">
                  &rarr;
                </span>
              </Link>
              <Link className={styles.secondaryCta} to="/docs/tutorials">
                Explore Tutorials
              </Link>
              <Link className={styles.ghostCta} to="/showcase">
                View Showcase
              </Link>
            </div>

            <div className={styles.platformRow} aria-label="Supported target platforms">
              <span className={styles.platformLabel}>Targets</span>
              <ul className={styles.platformList}>
                {PLATFORMS.map((platform) => (
                  <li key={platform} className={styles.platformPill}>
                    {platform}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroArtworkFrame}>
              <picture>
                <source srcSet="/images/hero-airsdk.webp" type="image/webp" />
                <img
                  src="/images/hero-airsdk.jpg"
                  alt="AIR SDK crimson core connected to desktop, mobile, and 3D game surfaces"
                  width={1152}
                  height={864}
                  fetchPriority="high"
                  decoding="async"
                  className={styles.heroArtwork}
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
