import React from 'react';
import clsx from 'clsx';
import styles from './HomepageFeature.module.css';

interface HomepageFeatureProps {
  eyebrow: string;
  title: string;
  description: React.ReactNode;
  highlights?: string[];
  illustration: React.ReactNode;
  reverse?: boolean;
}

export default function HomepageFeature({
  eyebrow,
  title,
  description,
  highlights,
  illustration,
  reverse,
}: HomepageFeatureProps) {
  return (
    <div
      className={clsx(
        styles.feature,
        reverse ? styles.featureReverse : styles.featureForward
      )}
    >
      <div className={styles.visualCol}>
        <div className={styles.illustrationFrame}>{illustration}</div>
      </div>
      <div className={styles.contentCol}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.subtitle}>{description}</p>
        {highlights && highlights.length > 0 && (
          <ul className={styles.highlights}>
            {highlights.map((item) => (
              <li key={item} className={styles.highlightItem}>
                <span className={styles.checkIcon} aria-hidden="true">
                  &#10003;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
