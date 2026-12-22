import React from 'react';
import { Flower2, Heart, Sparkles } from 'lucide-react';

const ITEMS = [
  { top: '9%', left: '5%', kind: 'heart', size: 18, tone: 'pink', dur: '8s', delay: '0s', rot: '-12deg' },
  { top: '16%', left: '91%', kind: 'sparkle', size: 18, tone: 'lilac', dur: '10s', delay: '1.2s', rot: '10deg' },
  { top: '42%', left: '3%', kind: 'flower', size: 22, tone: 'lilac', dur: '12s', delay: '0.5s', rot: '8deg' },
  { top: '58%', left: '94%', kind: 'heart', size: 16, tone: 'rose', dur: '9s', delay: '2s', rot: '14deg' },
  { top: '76%', left: '7%', kind: 'sparkle', size: 20, tone: 'pink', dur: '11s', delay: '0.8s', rot: '-8deg' },
  { top: '82%', left: '89%', kind: 'flower', size: 20, tone: 'rose', dur: '9.5s', delay: '1.6s', rot: '-14deg' },
  { top: '28%', left: '83%', kind: 'heart', size: 13, tone: 'pink', dur: '7.5s', delay: '0.4s', rot: '6deg' },
  { top: '68%', left: '16%', kind: 'heart', size: 14, tone: 'lilac', dur: '8.8s', delay: '1.9s', rot: '-6deg' },
];

export const FloatingDecor: React.FC = () => {
  return (
    <div className="floating-decor" aria-hidden="true">
      {ITEMS.map((item, i) => (
        <span
          key={i}
          className={`floating-doodle floating-doodle--${item.tone}`}
          style={
            {
              top: item.top,
              left: item.left,
              '--dur': item.dur,
              '--delay': item.delay,
              '--rot': item.rot,
            } as React.CSSProperties
          }
        >
          {item.kind === 'heart' && <Heart size={item.size} strokeWidth={1.8} />}
          {item.kind === 'sparkle' && <Sparkles size={item.size} strokeWidth={1.6} />}
          {item.kind === 'flower' && <Flower2 size={item.size} strokeWidth={1.5} />}
        </span>
      ))}
    </div>
  );
};
