import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './DownloadButton.module.css';

interface DownloadButtonProps {
  downloadUrl: string;
  label?: string;
  className?: string;
  highlight?: boolean;
}

const DownloadButton: React.FC<DownloadButtonProps> = ({
  downloadUrl,
  label = 'Download',
  className,
  highlight = true,
}) => {
  return (
    <Link
      className={clsx(
        styles.downloadButton,
        highlight ? styles.primary : styles.secondary,
        className
      )}
      to={downloadUrl}
      target="_blank"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className={styles.downloadIcon}
        aria-hidden="true"
      >
        <path
          d="M12 3V15M12 15L7 10M12 15L17 10M4 19H20"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>{label}</span>
    </Link>
  );
};

export default DownloadButton;
