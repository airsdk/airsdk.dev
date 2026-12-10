import React from 'react';
import styles from './styles.module.css';

interface FullWidthCardProps {
  left: React.ReactNode;
  right: React.ReactNode;
}

export default function FullWidthCard({ left, right }: FullWidthCardProps) {
  return (
    <article className={styles.fullwidthCard}>
      <div className={styles.fullwidthLeft}>{left}</div>
      <div className={styles.fullwidthRight}>{right}</div>
    </article>
  );
}
