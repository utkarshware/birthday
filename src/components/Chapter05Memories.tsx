import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Heart,
  RotateCw,
  X,
} from 'lucide-react';
import type { BirthdaySiteContent, ScrapbookPhoto, SecretMessage } from '../types';
import { SecretSticker } from './SecretSticker';

interface Chapter05MemoriesProps {
  content: BirthdaySiteContent['memories'];
  secret: SecretMessage;
  secretFound: boolean;
  onDiscoverSecret: (secret: SecretMessage) => void;
  onBack: () => void;
  onNext: () => void;
}

export const Chapter05Memories: React.FC<Chapter05MemoriesProps> = ({
  content,
  secret,
  secretFound,
  onDiscoverSecret,
  onBack,
  onNext,
}) => {
  const [activePhoto, setActivePhoto] = useState<ScrapbookPhoto | null>(null);
  const [reasonIdx, setReasonIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seenIds, setSeenIds] = useState<string[]>([]);

  const currentReason = content.reasons[reasonIdx];

  const markSeen = (id: string) => {
    setSeenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleToggleFlip = () => {
    const next = !flipped;
    setFlipped(next);
    if (next) {
      markSeen(currentReason.id);
    }
  };

  const handleNextReason = () => {
    if (flipped) {
      setFlipped(false);
      window.setTimeout(() => {
        const nextIdx = (reasonIdx + 1) % content.reasons.length;
        setReasonIdx(nextIdx);
        setFlipped(true);
        markSeen(content.reasons[nextIdx].id);
      }, 280);
    } else {
      const nextIdx = (reasonIdx + 1) % content.reasons.length;
      setReasonIdx(nextIdx);
      setFlipped(true);
      markSeen(content.reasons[nextIdx].id);
    }
  };

  return (
    <section className="chapter-enter" aria-label="Our Little Memories">
      <div className="section-header-center">
        <span className="eyebrow-pill">
          <Camera size={13} />
          {content.eyebrow}
        </span>
        <h1 className="chapter-heading">{content.title}</h1>
        <p className="chapter-lead">{content.subtitle}</p>
      </div>

      {/* Part A: 4-Polaroid Scrapbook */}
      <div className="scrapbook-grid">
        {content.photos.map((photo) => (
          <figure
            key={photo.id}
            className="polaroid scrapbook-polaroid"
            style={{ '--tilt': `${photo.tilt}deg` } as React.CSSProperties}
            onClick={() => setActivePhoto(photo)}
          >
            <div className={`washi-tape washi-tape--${photo.tapeColor}`} aria-hidden="true" />
            <span className="scrapbook-polaroid__prompt">{photo.promptLabel}</span>
            <div className="polaroid__photo-wrap">
              <img src={photo.src} alt={photo.alt} />
            </div>
            <figcaption className="polaroid__caption-area">
              <p className="polaroid__caption">{photo.caption}</p>
              <span className="polaroid__tag">{photo.dateTag}</span>
            </figcaption>
          </figure>
        ))}

        {/* Hidden Secret #4 — tucked playfully near the bottom corner of the scrapbook */}
        <SecretSticker
          secret={secret}
          found={secretFound}
          onDiscover={onDiscoverSecret}
          className="secret-placement"
          style={{ bottom: -20, left: 6 }}
        />
      </div>

      {/* Part B: Reasons Why I Love You — Interactive Flip Card */}
      <div className="reasons-panel">
        <span className="eyebrow-pill">
          <Heart size={13} fill="currentColor" />
          {content.reasonsEyebrow}
        </span>
        <h2 className="chapter-heading" style={{ fontSize: 'clamp(1.65rem, 3.6vw, 2.25rem)' }}>
          {content.reasonsTitle}
        </h2>
        <p className="chapter-lead">{content.reasonsSubtitle}</p>

        <div className="flip-scene">
          <button
            type="button"
            className={`flip-card ${flipped ? 'is-flipped' : ''}`}
            onClick={handleToggleFlip}
            aria-label={flipped ? 'Flip card back' : 'Reveal reason why I love you'}
          >
            <div className="flip-card__face flip-card__front">
              <span className="flip-card__number">{currentReason.number}</span>
              <span className="flip-card__front-label">Reason #{currentReason.number} for Sam</span>
              <span className="flip-card__tap-hint">Tap to flip & reveal ♡</span>
            </div>

            <div className="flip-card__face flip-card__back">
              <span className="flip-card__tag">{currentReason.tag}</span>
              <h3 className="flip-card__headline">{currentReason.headline}</h3>
              <p className="flip-card__detail">{currentReason.detail}</p>
            </div>
          </button>
        </div>

        <div className="reasons-controls">
          <button type="button" className="btn-soft" onClick={handleToggleFlip}>
            <RotateCw size={15} />
            {flipped ? 'Flip Back' : 'Reveal This Reason'}
          </button>
          <button type="button" className="btn-primary" onClick={handleNextReason}>
            Next Reason →
          </button>
        </div>

        <p className="reasons-count">
          Showing {reasonIdx + 1} of {content.reasons.length} · Unlocked: {seenIds.length} / {content.reasons.length}
        </p>
      </div>

      {/* Photo Lightbox */}
      {activePhoto && (
        <div
          className="lightbox-backdrop"
          onClick={() => setActivePhoto(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-polaroid" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo"
            >
              <X size={18} />
            </button>
            <span className="scrapbook-polaroid__prompt">{activePhoto.promptLabel}</span>
            <img src={activePhoto.src} alt={activePhoto.alt} />
            <div className="polaroid__caption-area">
              <p className="polaroid__caption">{activePhoto.caption}</p>
              <span className="polaroid__tag">{activePhoto.dateTag}</span>
            </div>
          </div>
        </div>
      )}

      <div className="chapter-footer-nav">
        <button type="button" className="btn-soft" onClick={onBack}>
          <ArrowLeft size={15} /> Back
        </button>
        <button type="button" className="btn-primary" onClick={onNext}>
          Next: A Little Something <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
};
