import React from 'react';
import styles from './styles.module.css';

interface CommunityHeaderProps {
  title: string;
  description: string;
}

export default function CommunityHeader({ title, description }: CommunityHeaderProps) {
  return (
    <header className={styles.communityHeader}>
      <div className={styles.headerAtmosphere} aria-hidden="true" />
      <div className="container">
        <div className={styles.headerInner}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            Global AIR Developer Network
          </div>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.communityContent}>{description}</p>
        </div>
      </div>
    </header>
  );
}
