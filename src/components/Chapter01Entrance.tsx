import React, { useRef, useState } from 'react';
import { ArrowLeft, Heart, Lock, Sparkles } from 'lucide-react';
import type { BirthdaySiteContent } from '../types';

interface Chapter01EntranceProps {
  content: BirthdaySiteContent['entrance'];
  onEnter: () => void;
}

interface BurstHeart {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  color: string;
  alpha: number;
}

export const Chapter01Entrance: React.FC<Chapter01EntranceProps> = ({ content, onEnter }) => {
  const [rejected, setRejected] = useState(false);
  const [bursting, setBursting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const launchHeartBurst = (originX: number, originY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#E58AB2', '#F4B8D0', '#C45C8B', '#DCCDF4', '#FF9EC4', '#FCE7EF'];
    const hearts: BurstHeart[] = Array.from({ length: 46 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 46 + (Math.random() - 0.5) * 0.25;
      const speed = 150 + Math.random() * 340;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 90,
        size: 8 + Math.random() * 11,
        rot: (Math.random() - 0.5) * 0.8,
        vRot: (Math.random() - 0.5) * 3.5,
        color: colors[i % colors.length],
        alpha: 1,
      };
    });

    let prev = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.04, (now - prev) / 1000);
      prev = now;
      ctx.clearRect(0, 0, width, height);

      let alive = 0;
      hearts.forEach((h) => {
        h.x += h.vx * dt;
        h.y += h.vy * dt;
        h.vy += 260 * dt;
        h.vx *= 0.985;
        h.rot += h.vRot * dt;
        h.alpha -= dt * 0.95;
        if (h.alpha <= 0.02) return;
        alive++;

        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.rotate(h.rot);
        ctx.globalAlpha = Math.max(0, h.alpha);
        ctx.fillStyle = h.color;
        const s = h.size;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.35);
        ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.55, -s, 0, -s * 0.38);
        ctx.bezierCurveTo(s * 0.55, -s, s, -s * 0.35, 0, s * 0.35);
        ctx.fill();
        ctx.restore();
      });

      if (alive > 0) {
        requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    requestAnimationFrame(step);
  };

  const handleYes = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (bursting) return;
    setBursting(true);
    const rect = e.currentTarget.getBoundingClientRect();
    launchHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    window.setTimeout(() => {
      onEnter();
    }, 680);
  };

  return (
    <section className="entrance-wrapper chapter-enter" aria-label="The Secret Entrance">
      <canvas ref={canvasRef} className="burst-overlay-canvas" aria-hidden="true" />

      {!rejected ? (
        <div className="entrance-card">
          <div className="washi-tape washi-tape--pink" aria-hidden="true" />

          <div className="entrance-card__badge" aria-hidden="true">
            <Lock size={28} strokeWidth={1.8} />
          </div>

          <span className="eyebrow-pill">
            <Sparkles size={13} />
            {content.eyebrow}
          </span>

          <h1 className="entrance-title">
            {content.questionLine1}{' '}
            <span className="entrance-title__name">{content.questionHighlight}</span>
          </h1>

          <p className="entrance-subtext">{content.subtext}</p>

          <div className="entrance-actions">
            <button
              type="button"
              className="btn-primary btn-yes"
              onClick={handleYes}
              disabled={bursting}
            >
              <Heart size={18} fill="currentColor" />
              {content.yesLabel}
            </button>

            <button
              type="button"
              className="btn-soft btn-no"
              onClick={() => setRejected(true)}
              disabled={bursting}
            >
              {content.noLabel}
            </button>
          </div>

          <span className="entrance-corner-note" aria-hidden="true">
            no boys allowed (except me)
          </span>
        </div>
      ) : (
        <div className="entrance-card rejection-card" role="alert">
          <div className="washi-tape washi-tape--lilac" aria-hidden="true" />

          <span className="rejection-emoji" aria-hidden="true">
            {content.rejectionEmoji}
          </span>

          <h1 className="rejection-title">{content.rejectionHeadline}</h1>

          <div className="rejection-lines">
            <p>{content.rejectionLine1}</p>
            <p>
              <strong>{content.rejectionLine2}</strong>
            </p>
            <p>{content.rejectionLine3}</p>
          </div>

          <button type="button" className="btn-primary" onClick={() => setRejected(false)}>
            <ArrowLeft size={16} />
            {content.rejectionButton}
          </button>
        </div>
      )}
    </section>
  );
};
