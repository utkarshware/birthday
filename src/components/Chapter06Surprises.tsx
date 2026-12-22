import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Gift,
  Sparkles,
  Ticket,
} from 'lucide-react';
import type { BirthdaySiteContent, SecretMessage } from '../types';
import { SecretSticker } from './SecretSticker';

interface Chapter06SurprisesProps {
  content: BirthdaySiteContent['surprises'];
  redeemedCoupons: string[];
  onToggleRedeem: (couponId: string) => void;
  foundSecrets: string[];
  secret: SecretMessage;
  onDiscoverSecret: (secret: SecretMessage) => void;
  onBack: () => void;
  onNext: () => void;
}

export const Chapter06Surprises: React.FC<Chapter06SurprisesProps> = ({
  content,
  redeemedCoupons,
  onToggleRedeem,
  foundSecrets,
  secret,
  onDiscoverSecret,
  onBack,
  onNext,
}) => {
  const [revealedIds, setRevealedIds] = useState<string[]>(() => [...redeemedCoupons]);

  const handleCouponClick = (id: string) => {
    if (!revealedIds.includes(id)) {
      setRevealedIds((prev) => [...prev, id]);
      return;
    }
    onToggleRedeem(id);
  };

  return (
    <section className="chapter-enter" aria-label="A Little Something For You">
      <div className="section-header-center">
        <span className="eyebrow-pill">
          <Gift size={13} />
          {content.eyebrow}
        </span>
        <h1 className="chapter-heading">{content.title}</h1>
        <p className="chapter-lead">{content.subtitle}</p>
      </div>

      {/* Part A: Vintage Birthday Coupons */}
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <h2
          className="chapter-heading"
          style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2rem)', marginTop: 0 }}
        >
          {content.couponsHeading}
        </h2>
        <p className="chapter-lead">{content.couponsSubtext}</p>
      </div>

      <div className="coupons-grid">
        {content.coupons.map((coupon) => {
          const isRevealed = revealedIds.includes(coupon.id);
          const isRedeemed = redeemedCoupons.includes(coupon.id);

          return (
            <button
              key={coupon.id}
              type="button"
              className={`ticket-coupon ticket-coupon--${coupon.accent} ${isRedeemed ? 'is-redeemed' : ''}`}
              onClick={() => handleCouponClick(coupon.id)}
              aria-label={
                !isRevealed
                  ? `Reveal coupon ${coupon.title}`
                  : isRedeemed
                  ? `${coupon.title} redeemed`
                  : `Redeem ${coupon.title}`
              }
            >
              <div className="ticket-coupon__body">
                {isRedeemed && <span className="ticket-coupon__stamp">REDEEMED ♡</span>}
                <span className="ticket-coupon__emoji" aria-hidden="true">
                  {coupon.emoji}
                </span>
                <h3 className="ticket-coupon__title">{coupon.title}</h3>
                <p className="ticket-coupon__subtitle">{coupon.subtitle}</p>

                {isRevealed ? (
                  <p className="ticket-coupon__note">{coupon.note}</p>
                ) : (
                  <p className="ticket-coupon__mystery">tap to peek inside this ticket ✨</p>
                )}
              </div>

              <div className="ticket-coupon__stub">
                <Ticket size={16} color="#C45C8B" />
                <span className="ticket-coupon__code">{coupon.code}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Part B: Secret Hidden Messages Tracker (locations are NOT revealed!) */}
      <div className="secrets-tracker-card">
        <span className="eyebrow-pill">
          <Sparkles size={13} />
          {foundSecrets.length} / {content.secrets.length} found
        </span>
        <h3>{content.secretsHeading}</h3>
        <p>{content.secretsHint}</p>

        <div className="secrets-chips">
          {content.secrets.map((item, idx) => {
            const isFound = foundSecrets.includes(item.id);
            return (
              <div key={item.id} className={`secret-chip ${isFound ? 'is-found' : ''}`}>
                {isFound ? `“${item.message}”` : `Secret #${idx + 1} · still hiding…`}
              </div>
            );
          })}
        </div>

        {/* Hidden Secret #5 — playfully tucked on the edge of the secret tracker card! */}
        <SecretSticker
          secret={secret}
          found={foundSecrets.includes(secret.id)}
          onDiscover={onDiscoverSecret}
          className="secret-placement"
          style={{ top: -14, right: 16 }}
        />
      </div>

      <div className="chapter-footer-nav">
        <button type="button" className="btn-soft" onClick={onBack}>
          <ArrowLeft size={15} /> Back
        </button>
        <button type="button" className="btn-primary" onClick={onNext}>
          Next: Make A Wish & Cake! <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
};
