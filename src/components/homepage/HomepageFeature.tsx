import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './HomepageFeature.module.css';

interface HomepageFeatureProps {
  eyebrow: string;
  accent?: 'crimson' | 'sky' | 'teal';
  title: string;
  description: React.ReactNode;
  ctaLabel?: string;
  ctaUrl?: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
  illustration: React.ReactNode;
  reverse?: boolean;
  tinted?: boolean;
}

export default function HomepageFeature({
  eyebrow,
  accent = 'crimson',
  title,
  description,
  ctaLabel,
  ctaUrl,
  secondaryLabel,
  secondaryUrl,
  illustration,
  reverse,
  tinted,
}: HomepageFeatureProps) {
  return (
    <section className={clsx(styles.band, tinted && styles.bandTinted)}>
      <div className="container">
        <div
          className={clsx(
            styles.feature,
            reverse ? styles.featureReverse : styles.featureForward
          )}
        >
          <div className={styles.visualCol}>
            <div className={styles.illustrationWrap}>{illustration}</div>
          </div>

          <div className={styles.contentCol}>
            <span className={clsx(styles.eyebrow, styles[`accent_${accent}`])}>
              {eyebrow}
            </span>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.subtitle}>{description}</p>
            {(ctaLabel || secondaryLabel) && (
              <div className={styles.actions}>
                {ctaLabel && ctaUrl && (
                  <Link className="button button--outline button--primary" to={ctaUrl}>
                    {ctaLabel}
                  </Link>
                )}
                {secondaryLabel && secondaryUrl && (
                  <Link className={styles.textLink} to={secondaryUrl}>
                    {secondaryLabel} &rarr;
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
