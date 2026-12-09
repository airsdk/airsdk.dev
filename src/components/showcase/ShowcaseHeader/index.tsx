import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

interface ShowcaseHeaderProps {
  title: string;
  description: string;
  linkText: string;
  linkUrl: string;
  totalCount: number;
}

export default function ShowcaseHeader({
  title,
  description,
  linkText,
  linkUrl,
  totalCount,
}: ShowcaseHeaderProps) {
  return (
    <header className={styles.showcaseHeader}>
      <div className={styles.headerAtmosphere} aria-hidden="true" />
      <div className="container">
        <div className={styles.headerInner}>
          <div className={styles.headerCopy}>
            <div className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              {totalCount} Production Apps &amp; Games
            </div>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.description}>{description}</p>
            <div className={styles.buttons}>
              <Link className={styles.primaryCta} to={linkUrl}>
                {linkText} &rarr;
              </Link>
            </div>
          </div>

          <div className={styles.headerVisual}>
            <div className={styles.artworkFrame}>
              <picture>
                <source srcSet="/images/hero-showcase.webp" type="image/webp" />
                <img
                  src="/images/hero-showcase.jpg"
                  alt="Floating gallery of cross-platform games and applications built with AIR SDK"
                  width={1200}
                  height={675}
                  fetchPriority="high"
                  decoding="async"
                  className={styles.artwork}
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
