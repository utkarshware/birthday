import React from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import type { ChapterMeta } from '../types';

interface ChapterNavProps {
  brand: string;
  chapters: ChapterMeta[];
  currentIndex: number;
  maxReachedIndex: number;
  onGoTo: (index: number) => void;
  onBack: () => void;
  onNext: () => void;
  onRestart: () => void;
}

export const ChapterNav: React.FC<ChapterNavProps> = ({
  brand,
  chapters,
  currentIndex,
  maxReachedIndex,
  onGoTo,
  onBack,
  onNext,
  onRestart,
}) => {
  const current = chapters[currentIndex];
  const isLast = currentIndex === chapters.length - 1;
  const progressPct = ((currentIndex + 1) / chapters.length) * 100;

  return (
    <header className="chapter-nav">
      <div className="chapter-nav__inner">
        <button
          type="button"
          className="chapter-nav__brand"
          onClick={() => onGoTo(0)}
          title="Back to start"
        >
          <span>{brand}</span>
        </button>

        <div className="chapter-nav__center">
          <span className="chapter-nav__count">{current.numberLabel}</span>
          <span className="chapter-nav__title">{current.navTitle}</span>
        </div>

        <div className="chapter-nav__buttons">
          <button
            type="button"
            className="nav-step-btn"
            onClick={onBack}
            disabled={currentIndex === 0}
            aria-label="Previous chapter"
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </button>

          {isLast ? (
            <button
              type="button"
              className="nav-step-btn nav-step-btn--primary"
              onClick={onRestart}
              aria-label="Restart experience"
            >
              <RotateCcw size={13} />
              <span>Restart</span>
            </button>
          ) : (
            <button
              type="button"
              className="nav-step-btn nav-step-btn--primary"
              onClick={onNext}
              aria-label="Next chapter"
            >
              <span>Next</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="chapter-progress-wrap">
        <div
          className="chapter-progress-track"
          role="progressbar"
          aria-valuenow={currentIndex + 1}
          aria-valuemin={1}
          aria-valuemax={chapters.length}
        >
          <div className="chapter-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="chapter-dots" aria-label="Jump to chapter">
          {chapters.map((ch) => {
            const active = ch.index === currentIndex;
            const visited = ch.index <= maxReachedIndex;
            return (
              <button
                key={ch.index}
                type="button"
                className={`chapter-dot ${active ? 'is-active' : ''} ${visited && !active ? 'is-done' : ''}`}
                onClick={() => onGoTo(ch.index)}
                title={`${ch.numberLabel}: ${ch.navTitle}`}
                aria-label={`Go to ${ch.numberLabel}: ${ch.navTitle}`}
              />
            );
          })}
        </div>
      </div>
    </header>
  );
};
