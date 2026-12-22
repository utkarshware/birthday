import React from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';
import type { SecretMessage } from '../types';

interface SecretModalProps {
  secret: SecretMessage;
  foundCount: number;
  totalCount: number;
  onClose: () => void;
}

export const SecretModal: React.FC<SecretModalProps> = ({
  secret,
  foundCount,
  totalCount,
  onClose,
}) => {
  return (
    <div className="secret-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="secret-modal" onClick={(e) => e.stopPropagation()}>
        <div className="secret-modal__icon">
          {secret.sticker === 'heart' && <Heart size={26} fill="currentColor" />}
          {secret.sticker === 'star' && <Star size={26} fill="currentColor" />}
          {secret.sticker === 'sparkle' && <Sparkles size={26} />}
        </div>

        <span className="secret-modal__vibe">
          you found a secret · {secret.vibe}
        </span>

        <p className="secret-modal__msg">“{secret.message}”</p>

        <p className="secret-modal__count">
          Secrets discovered: {foundCount} / {totalCount}
        </p>

        <button type="button" className="btn-primary" onClick={onClose}>
          Aww, keep it secret 💗
        </button>
      </div>
    </div>
  );
};
