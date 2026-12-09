import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import { Highlight, themes } from 'prism-react-renderer';
import styles from './HomepageCodeBlock.module.css';

const vsDark = themes.vsDark;

interface HomepageCodeBlockProps {
  code: string;
  language: string;
  codesrc: string;
  title: React.ReactNode;
  description: React.ReactNode;
}

export default function HomepageCodeBlock({
  code,
  language,
  codesrc,
  title,
  description,
}: HomepageCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      });
    }
  };

  return (
    <div className={styles.codeSectionCard}>
      <div className={styles.editorCol}>
        <div className={styles.editorWindow}>
          <div className={styles.editorHeader}>
            <div className={styles.windowDots} aria-hidden="true">
              <span className={styles.dotRed} />
              <span className={styles.dotYellow} />
              <span className={styles.dotGreen} />
            </div>
            <span className={styles.fileName}>{codesrc}</span>
            <button
              type="button"
              onClick={handleCopy}
              className={styles.copyButton}
              aria-label="Copy ActionScript example code"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <Highlight theme={vsDark} code={code} language={language}>
            {({ className, style, tokens, getLineProps, getTokenProps }) => (
              <pre className={`${className} ${styles.codePre}`} style={style}>
                {tokens.map((line, i) => (
                  <div key={i} {...getLineProps({ line })}>
                    <span className={styles.lineNumber} aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className={styles.lineContent}>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </span>
                  </div>
                ))}
              </pre>
            )}
          </Highlight>
        </div>
      </div>

      <div className={styles.infoCol}>
        <span className={styles.eyebrow}>ActionScript 3.0</span>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.subtitle}>{description}</p>
        <div className={styles.actions}>
          <Link className="button button--primary" to="/docs/basics/create-an-app">
            Build Your First App &rarr;
          </Link>
          <Link className={styles.secondaryLink} to="/reference">
            Browse API Reference
          </Link>
        </div>
      </div>
    </div>
  );
}
