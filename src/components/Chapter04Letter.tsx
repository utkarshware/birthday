import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Feather, Heart, RotateCcw } from 'lucide-react';
import type { BirthdaySiteContent, SecretMessage } from '../types';
import { SecretSticker } from './SecretSticker';

interface Chapter04LetterProps {
  content: BirthdaySiteContent['letter'];
  secret: SecretMessage;
  secretFound: boolean;
  onDiscoverSecret: (secret: SecretMessage) => void;
  onBack: () => void;
  onNext: () => void;
}

export const Chapter04Letter: React.FC<Chapter04LetterProps> = ({
  content,
  secret,
  secretFound,
  onDiscoverSecret,
  onBack,
  onNext,
}) => {
  const [stage, setStage] = useState<'closed' | 'opening' | 'open'>('closed');

  const handleOpen = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    window.setTimeout(() => {
      setStage('open');
    }, 950);
  };

  return (
    <section className="letter-stage chapter-enter" aria-label="A Letter For You">
      <div className="section-header-center">
        <span className="eyebrow-pill">
          <Feather size={13} />
          {content.eyebrow}
        </span>
        <h1 className="chapter-heading">{content.title}</h1>
        <p className="chapter-lead">
          {stage === 'open' ? content.subtitleOpen : content.subtitleClosed}
        </p>

        {/* Hidden Secret #3 — quiet sparkle near the header edge */}
        <SecretSticker
          secret={secret}
          found={secretFound}
          onDiscover={onDiscoverSecret}
          className="secret-placement"
          style={{ bottom: -10, left: 8 }}
        />
      </div>

      {stage !== 'open' ? (
        <>
          <button
            type="button"
            className={`envelope-shell ${stage === 'opening' ? 'is-opening' : ''}`}
            onClick={handleOpen}
            aria-label="Open birthday letter envelope"
          >
            <div className="envelope-back" />
            <div className="envelope-paper-slide">
              <span>{content.salutation}</span>
              <small>{content.dateLine}</small>
            </div>
            <div className="envelope-pocket" />
            <div className="envelope-flap" />
            <div className="envelope-seal">
              <Heart size={26} fill="currentColor" />
            </div>
          </button>
          <span className="envelope-hint">
            {stage === 'opening' ? 'unfolding just for you...' : 'tap the heart seal to open'}
          </span>
        </>
      ) : (
        <>
          <article className="letter-sheet">
            <div className="washi-tape washi-tape--lilac" aria-hidden="true" />

            <div className="letter-sheet__top">
              <span className="letter-stamp">
                <Heart size={11} fill="currentColor" />
                {content.stampText}
              </span>
              <span className="letter-date">{content.dateLine}</span>
            </div>

            <p className="letter-salutation">{content.salutation}</p>

            <div className="letter-body">
              {content.paragraphs.map((block, i) => (
                <p key={i}>{block.text}</p>
              ))}
            </div>

            <div className="letter-signature-block">
              <p className="letter-closing">{content.closing}</p>
              <p className="letter-signature">{content.signature}</p>
              <svg
                className="letter-flourish"
                viewBox="0 0 180 28"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 18 C52 4, 128 4, 170 16"
                  stroke="#E58AB2"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="90" cy="10" r="2.6" fill="#C45C8B" />
              </svg>
            </div>

            <p className="letter-ps">{content.postScript}</p>
          </article>

          <div className="letter-actions">
            <button type="button" className="btn-soft" onClick={() => setStage('closed')}>
              <RotateCcw size={14} /> Fold Envelope Back
            </button>
          </div>
        </>
      )}

      <div className="chapter-footer-nav" style={{ width: '100%' }}>
        <button type="button" className="btn-soft" onClick={onBack}>
          <ArrowLeft size={15} /> Back
        </button>
        <button type="button" className="btn-primary" onClick={onNext}>
          Next: Our Little Memories <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
};
