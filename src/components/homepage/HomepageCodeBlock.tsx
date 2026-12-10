import React, { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { Highlight, themes } from 'prism-react-renderer';
import styles from './HomepageCodeBlock.module.css';

const vsDark = themes.vsDark;

interface CodeExample {
  id: string;
  label: string;
  fileName: string;
  summary: string;
  code: string;
}

const EXAMPLES: CodeExample[] = [
  {
    id: 'hello',
    label: 'Hello World',
    fileName: 'MyApp.as',
    summary:
      'Extend Sprite and attach a TextField to render crisp vector text across iOS, Android, Windows, macOS, and Linux from one file.',
    code: `package
{
    import flash.display.Sprite;
    import flash.text.TextField;

    public class MyApp extends Sprite
    {
        private var textField:TextField;

        public function MyApp():void
        {
            textField = new TextField();
            textField.text = "Hello World!";
            addChild(textField);
        }
    }
}`,
  },
  {
    id: 'interactive',
    label: 'Interactive Stage',
    fileName: 'InteractiveButton.as',
    summary:
      'Wire native pointer and touch events cleanly with ActionScript 3.0 event listeners and hardware-accelerated display objects.',
    code: `package
{
    import flash.display.Sprite;
    import flash.events.MouseEvent;

    public class InteractiveButton extends Sprite
    {
        public function InteractiveButton():void
        {
            graphics.beginFill(0xED1C23);
            graphics.drawRoundRect(0, 0, 180, 52, 26, 26);
            graphics.endFill();

            buttonMode = true;
            addEventListener(MouseEvent.CLICK, onTap);
        }

        private function onTap(event:MouseEvent):void
        {
            trace("AIR button tapped!");
        }
    }
}`,
  },
];

export default function HomepageCodeBlock() {
  const [activeId, setActiveId] = useState(EXAMPLES[0].id);
  const [copied, setCopied] = useState(false);

  const active = EXAMPLES.find((item) => item.id === activeId) ?? EXAMPLES[0];

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(active.code).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      });
    }
  };

  return (
    <div className={styles.codeLayout}>
      <div className={styles.infoCol}>
        <span className={styles.eyebrow}>ActionScript 3.0</span>
        <h2 className={styles.title}>Familiar, strongly typed, and expressive</h2>
        <p className={styles.subtitle}>{active.summary}</p>

        <div className={styles.tabList} role="tablist" aria-label="ActionScript code examples">
          {EXAMPLES.map((example) => {
            const isSelected = example.id === active.id;
            return (
              <button
                key={example.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={clsx(styles.tabButton, isSelected && styles.tabButtonActive)}
                onClick={() => {
                  setActiveId(example.id);
                  setCopied(false);
                }}
              >
                {example.label}
              </button>
            );
          })}
        </div>

        <div className={styles.actions}>
          <Link className="button button--primary" to="/docs/basics/create-an-app">
            Create your first app
          </Link>
          <Link className={styles.secondaryLink} to="/reference">
            API Reference &rarr;
          </Link>
        </div>
      </div>

      <div className={styles.editorCol}>
        <div className={styles.editorWindow}>
          <div className={styles.editorHeader}>
            <div className={styles.windowDots} aria-hidden="true">
              <span className={styles.dotRed} />
              <span className={styles.dotYellow} />
              <span className={styles.dotGreen} />
            </div>
            <span className={styles.fileName}>{active.fileName}</span>
            <button
              type="button"
              onClick={handleCopy}
              className={styles.copyButton}
              aria-label={`Copy ${active.fileName} code`}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <Highlight theme={vsDark} code={active.code} language="actionscript">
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
    </div>
  );
}
