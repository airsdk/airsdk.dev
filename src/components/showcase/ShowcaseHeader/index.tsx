import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

interface ShowcaseHeaderProps {
  title: string;
  description: string;
  linkText: string;
  linkUrl: string;
  totalCount?: number;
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
      <div className={styles.headerWash} aria-hidden="true" />
      <div className="container">
        <div className={styles.headerInner}>
          <div className={styles.headerCopy}>
            {typeof totalCount === 'number' && (
              <span className={styles.eyebrow}>
                {totalCount} Production Apps &amp; Games
              </span>
            )}
            <h1 className={styles.title}>{title}</h1>
            {description && <p className={styles.description}>{description}</p>}
            <div className={styles.buttons}>
              <Link className={styles.primaryCta} to={linkUrl}>
                {linkText} &rarr;
              </Link>
            </div>
          </div>

          <div className={styles.headerVisual}>
            <div className={styles.artworkWrap}>
              <picture className="air-light-only">
                <source srcSet="/images/hero-showcase-light.webp" type="image/webp" />
                <img
                  src="/images/hero-showcase-light.jpg"
                  alt="Floating collage of colorful mobile and desktop apps built with AIR SDK"
                  width={1200}
                  height={675}
                  fetchPriority="high"
                  decoding="async"
                  className={styles.artworkLight}
                />
              </picture>
              <picture className="air-dark-only">
                <source srcSet="/images/hero-showcase.webp" type="image/webp" />
                <img
                  src="/images/hero-showcase.jpg"
                  alt="Floating dark-glass gallery of apps and games built with AIR SDK"
                  width={1200}
                  height={675}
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
