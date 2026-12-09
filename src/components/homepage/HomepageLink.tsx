import React from 'react';
import Link from '@docusaurus/Link';
import styles from './HomepageLink.module.css';

interface HomepageLinkProps {
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
  link: string;
  ctaLabel?: string;
}

export default function HomepageLink({
  icon,
  title,
  description,
  link,
  ctaLabel = 'Open',
}: HomepageLinkProps) {
  return (
    <Link to={link} className={styles.linkCard}>
      <div className={styles.linkItemHeader}>{icon}</div>
      <div className={styles.linkItemContent}>
        <h3 className={styles.linkTitle}>{title}</h3>
        <p className={styles.linkDescription}>{description}</p>
        <span className={styles.linkCta}>
          {ctaLabel}
          <span className={styles.linkArrow} aria-hidden="true">
            &rarr;
          </span>
        </span>
      </div>
    </Link>
  );
}
