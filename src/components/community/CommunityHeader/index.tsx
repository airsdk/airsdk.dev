import React from 'react';
import styles from './styles.module.css';

interface CommunityHeaderProps {
  title: string;
  description: string;
}

export default function CommunityHeader({ title, description }: CommunityHeaderProps) {
  return (
    <header className={styles.communityHeader}>
      <div className={styles.headerWash} aria-hidden="true" />
      <div className="container">
        <div className={styles.headerInner}>
          <span className={styles.eyebrow}>Global AIR Developer Network</span>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.communityContent}>{description}</p>
        </div>
      </div>
    </header>
  );
}
