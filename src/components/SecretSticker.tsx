import React from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';
import type { SecretMessage } from '../types';

interface SecretStickerProps {
  secret: SecretMessage;
  found: boolean;
  onDiscover: (secret: SecretMessage) => void;
  className?: string;
  style?: React.CSSProperties;
}

export const SecretSticker: React.FC<SecretStickerProps> = ({
  secret,
  found,
  onDiscover,
  className = '',
  style,
}) => {
  return (
    <button
      type="button"
      className={`secret-sticker ${found ? 'is-found' : ''} ${className}`}
      style={style}
      onClick={() => onDiscover(secret)}
      aria-label={found ? `Re-read ${secret.title}` : 'Ooh, a tiny hidden sticker!'}
      title={found ? secret.title : '✨'}
    >
      {secret.sticker === 'heart' && <Heart size={15} fill={found ? 'currentColor' : 'rgba(229, 138, 178, 0.35)'} />}
      {secret.sticker === 'star' && <Star size={15} fill={found ? 'currentColor' : 'rgba(220, 205, 244, 0.6)'} />}
      {secret.sticker === 'sparkle' && <Sparkles size={15} />}
    </button>
  );
};
