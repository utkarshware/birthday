import React from 'react';
import { ArrowLeft, ArrowRight, Heart, Sparkles } from 'lucide-react';
import type { BirthdaySiteContent, SecretMessage } from '../types';
import { SecretSticker } from './SecretSticker';

interface Chapter02WelcomeProps {
  content: BirthdaySiteContent['welcome'];
  secret: SecretMessage;
  secretFound: boolean;
  onDiscoverSecret: (secret: SecretMessage) => void;
  onBack: () => void;
  onNext: () => void;
}

export const Chapter02Welcome: React.FC<Chapter02WelcomeProps> = ({
  content,
  secret,
  secretFound,
  onDiscoverSecret,
  onBack,
  onNext,
}) => {
  return (
    <section className="welcome-stage chapter-enter" aria-label="Welcome, My Girl">
      <div className="warning-sticker">
        <Sparkles size={14} />
        <span>{content.warningSticker}</span>
      </div>

      <h1 className="welcome-headline">{content.headline}</h1>
      <p className="welcome-subheadline">{content.subHeadline}</p>

      <div className="welcome-polaroid-area">
        <span className="doodle-tag doodle-tag--left" aria-hidden="true">
          she’s the prettiest ♡
        </span>

        <figure className="polaroid welcome-polaroid">
          <div className="washi-tape washi-tape--pink" aria-hidden="true" />
          <div className="polaroid__photo-wrap">
            <img src={content.photoSrc} alt={content.photoAlt} />
          </div>
          <figcaption className="polaroid__caption-area">
            <p className="polaroid__caption">{content.photoCaption}</p>
            <span className="polaroid__tag">{content.photoDateTag}</span>
          </figcaption>
        </figure>

        <span className="doodle-tag doodle-tag--right" aria-hidden="true">
          10/10 birthday girl
        </span>

        {/* Hidden Secret #1 — tucked near the bottom corner of the Polaroid */}
        <SecretSticker
          secret={secret}
          found={secretFound}
          onDiscover={onDiscoverSecret}
          className="secret-placement"
          style={{ bottom: -10, right: -16 }}
        />
      </div>

      <div className="welcome-copy">
        <p>{content.bodyLine1}</p>
        <p>{content.bodyLine2}</p>
      </div>

      <button type="button" className="btn-primary" onClick={onNext}>
        <Heart size={16} fill="currentColor" />
        <span>{content.ctaButton}</span>
      </button>

      <div className="chapter-footer-nav" style={{ width: '100%' }}>
        <button type="button" className="btn-soft" onClick={onBack}>
          <ArrowLeft size={15} /> Back
        </button>
        <button type="button" className="btn-primary" onClick={onNext}>
          Next Chapter <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
};
