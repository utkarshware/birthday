import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Flame,
  Heart,
  Mail,
  RotateCcw,
  Sparkles,
  Wind,
} from 'lucide-react';
import type { BirthdaySiteContent } from '../types';
import { audioEngine } from '../utils/audioEngine';

interface Chapter07CakeWishProps {
  content: BirthdaySiteContent['finale'];
  recipientName: string;
  wishText: string;
  wishSubmitted: boolean;
  onWishTextChange: (text: string) => void;
  onWishSubmitted: () => void;
  onBack: () => void;
  onRestart: () => void;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  color: string;
  isHeart: boolean;
  alpha: number;
}

const CANDLE_X = [108, 138, 168, 198, 228];

export const Chapter07CakeWish: React.FC<Chapter07CakeWishProps> = ({
  content,
  recipientName,
  wishText,
  wishSubmitted,
  onWishTextChange,
  onWishSubmitted,
  onBack,
  onRestart,
}) => {
  const [step, setStep] = useState<'wish' | 'cake'>(() => (wishSubmitted ? 'cake' : 'wish'));
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [justDelivered, setJustDelivered] = useState(false);
  const [lit, setLit] = useState<boolean[]>([true, true, true, true, true]);
  const [celebrated, setCelebrated] = useState(false);
  const [showFloatingHearts, setShowFloatingHearts] = useState(false);
  const confettiRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const allOut = lit.every((isOn) => !isOn);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const launchConfetti = () => {
    const canvas = confettiRef.current;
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

    const colors = ['#FCE7EF', '#F4B8D0', '#E58AB2', '#C45C8B', '#DCCDF4', '#FFE599'];
    const pieces: ConfettiPiece[] = Array.from({ length: 135 }, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const spread = 0.25 + Math.random() * 0.9;
      return {
        x: width * 0.5 + (Math.random() - 0.5) * 180,
        y: height * 0.45,
        vx: side * (120 + Math.random() * 340) * spread,
        vy: -240 - Math.random() * 340,
        size: i % 4 === 0 ? 8 + Math.random() * 6 : 5 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 7,
        color: colors[i % colors.length],
        isHeart: i % 4 === 0,
        alpha: 1,
      };
    });

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    let prev = performance.now();

    const stepFrame = (now: number) => {
      const dt = Math.min(0.04, (now - prev) / 1000);
      prev = now;
      ctx.clearRect(0, 0, width, height);

      let alive = 0;
      pieces.forEach((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 320 * dt;
        p.vx *= 0.992;
        p.rot += p.vRot * dt;
        p.alpha -= dt * 0.24;
        if (p.alpha <= 0.02 || p.y > height + 40) return;
        alive++;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        if (p.isHeart) {
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, s * 0.35);
          ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.52, -s, 0, -s * 0.38);
          ctx.bezierCurveTo(s * 0.52, -s, s, -s * 0.35, 0, s * 0.35);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.58);
        }
        ctx.restore();
      });

      if (alive > 0) {
        rafRef.current = requestAnimationFrame(stepFrame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafRef.current = requestAnimationFrame(stepFrame);
  };

  const triggerCelebration = () => {
    setCelebrated(true);
    setShowFloatingHearts(true);
    launchConfetti();
    audioEngine.playCelebrationSound();
  };

  const blowAllCandles = () => {
    if (allOut) return;
    setLit([false, false, false, false, false]);
    triggerCelebration();
  };

  const blowSingleCandle = (idx: number) => {
    setLit((prev) => {
      if (!prev[idx]) return prev;
      const next = [...prev];
      next[idx] = false;
      if (next.every((s) => !s)) {
        window.setTimeout(triggerCelebration, 120);
      }
      return next;
    });
  };

  const relightCandles = () => {
    setLit([true, true, true, true, true]);
    setCelebrated(false);
    setShowFloatingHearts(false);
  };

  const handleWishSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!wishText.trim() || submitting) return;
    const body = new URLSearchParams();
    new FormData(e.currentTarget).forEach((value, key) => body.set(key, String(value)));
    body.set('wish', wishText.trim());
    body.set('submittedAt', new Date().toISOString());
    setSubmitting(true);
    setSubmitError(false);

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (!response.ok) throw new Error('Wish submission failed');

      setJustDelivered(true);
      onWishSubmitted();
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const floatingHearts = Array.from({ length: 18 }, (_, i) => ({
    left: `${6 + ((i * 19) % 88)}%`,
    size: `${20 + (i % 4) * 7}px`,
    dur: `${4.2 + (i % 5) * 0.6}s`,
    delay: `${(i % 6) * 0.28}s`,
    drift: `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 3) * 14)}px`,
    glyph: i % 3 === 0 ? '💗' : i % 3 === 1 ? '💖' : '✨',
  }));

  return (
    <section className="chapter-enter" aria-label="Make A Wish and Cut Your Cake">
      <canvas ref={confettiRef} className="cake-confetti-canvas" aria-hidden="true" />

      {showFloatingHearts && (
        <div className="floating-hearts-layer" aria-hidden="true">
          {floatingHearts.map((h, i) => (
            <span
              key={i}
              className="rising-heart"
              style={
                {
                  left: h.left,
                  '--sz': h.size,
                  '--dur': h.dur,
                  '--delay': h.delay,
                  '--drift': h.drift,
                } as React.CSSProperties
              }
            >
              {h.glyph}
            </span>
          ))}
        </div>
      )}

      <div className="section-header-center">
        <span className="eyebrow-pill">
          <Sparkles size={13} />
          {content.eyebrow}
        </span>
      </div>

      {/* Part A: Make A Wish */}
      {step === 'wish' && (
        <div className="wish-card">
          {!justDelivered ? (
            <form
              name="birthday-wish"
              method="POST"
              onSubmit={handleWishSubmit}
            >
              <input type="hidden" name="form-name" value="birthday-wish" />
              <input name="bot-field" hidden tabIndex={-1} autoComplete="off" />
              <input type="hidden" name="from" value={recipientName} />
              <h1 className="wish-headline">{content.wishHeadline}</h1>
              <p className="wish-subtext">{content.wishSubtext}</p>

              <textarea
                name="wish"
                className="wish-textarea"
                placeholder={content.wishPlaceholder}
                value={wishText}
                onChange={(e) => onWishTextChange(e.target.value)}
                required
              />

              {submitError && <p role="alert">Your wish couldn’t be sent. Please try again.</p>}

              <div className="finale-btns">
                <button type="submit" className="btn-primary" disabled={submitting || !wishText.trim()}>
                  <Mail size={16} />
                  {submitting ? 'Sealing your wish...' : content.wishSubmitLabel}
                </button>

                <button type="button" className="btn-soft" onClick={() => setStep('cake')}>
                  Skip straight to cake →
                </button>
              </div>
            </form>
          ) : (
            <div className="wish-delivery">
              <div className="wish-envelope-fly" aria-hidden="true">
                <Heart size={36} fill="currentColor" />
              </div>
              <p className="wish-confirm-msg">{content.wishConfirmation}</p>
              <p className="wish-confirm-sub">{content.wishConfirmationSub}</p>
              <button type="button" className="btn-primary" onClick={() => setStep('cake')}>
                {content.proceedToCakeLabel}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Part B: Birthday Cake & Blow The Candles */}
      {step === 'cake' && (
        <div className="cake-stage">
          <h1 className="cake-headline">{content.cakeHeadline}</h1>
          <p className="cake-subtext">{content.cakeSubtext}</p>

          <div className="cake-svg-wrap">
            <svg viewBox="0 0 336 250" className="cake-svg" role="img" aria-label="Birthday cake with 5 candles">
              {/* Soft ground plate */}
              <ellipse cx="168" cy="222" rx="134" ry="18" fill="#F4B8D0" opacity="0.55" />
              <ellipse cx="168" cy="218" rx="118" ry="13" fill="#FFF8F0" stroke="#E58AB2" strokeWidth="2" />

              {/* Bottom tier */}
              <rect x="64" y="150" width="208" height="66" rx="18" fill="#FCE7EF" stroke="#E58AB2" strokeWidth="2" />
              <path
                d="M64 166 Q88 186 112 166 Q136 186 168 166 Q200 186 224 166 Q248 186 272 166 L272 156 Q272 150 264 150 L72 150 Q64 150 64 156 Z"
                fill="#F4B8D0"
              />
              {/* Bottom decorative pearls */}
              {[84, 110, 136, 168, 200, 226, 252].map((cx) => (
                <circle key={cx} cx={cx} cy="202" r="5" fill="#DCCDF4" stroke="#FFF8F0" strokeWidth="1.5" />
              ))}

              {/* Top tier */}
              <rect x="92" y="96" width="152" height="58" rx="16" fill="#FFF8F0" stroke="#E58AB2" strokeWidth="2" />
              <path
                d="M92 110 Q112 128 132 110 Q152 128 168 110 Q186 128 206 110 Q224 128 244 110 L244 104 Q244 96 236 96 L100 96 Q92 96 92 104 Z"
                fill="#DCCDF4"
              />
              {/* Cute tiny hearts on top tier */}
              <text x="122" y="142" fontSize="14" fill="#E58AB2">♡</text>
              <text x="161" y="143" fontSize="16" fill="#C45C8B">♥</text>
              <text x="200" y="142" fontSize="14" fill="#E58AB2">♡</text>

              {/* 5 Candles */}
              {CANDLE_X.map((cx, i) => {
                const isLit = lit[i];
                const stripeColor = i % 2 === 0 ? '#E58AB2' : '#B898E6';
                return (
                  <g key={cx}>
                    <rect
                      x={cx - 6}
                      y="58"
                      width="12"
                      height="40"
                      rx="4"
                      fill="#FFFDF9"
                      stroke={stripeColor}
                      strokeWidth="1.5"
                    />
                    <line x1={cx - 5} y1="68" x2={cx + 5} y2="63" stroke={stripeColor} strokeWidth="2.4" />
                    <line x1={cx - 5} y1="80" x2={cx + 5} y2="75" stroke={stripeColor} strokeWidth="2.4" />
                    <line x1={cx - 5} y1="92" x2={cx + 5} y2="87" stroke={stripeColor} strokeWidth="2.4" />
                    {/* Wick */}
                    <line x1={cx} y1="58" x2={cx} y2="51" stroke="#472836" strokeWidth="1.8" strokeLinecap="round" />

                    {isLit ? (
                      <g
                        className="candle-flame-group"
                        style={{ animationDelay: `${i * 0.14}s` }}
                        onClick={() => blowSingleCandle(i)}
                      >
                        <ellipse cx={cx} cy="40" rx="11" ry="15" fill="#FFE599" opacity="0.45" />
                        <path
                          d={`M${cx} 26 C${cx + 8} 36 ${cx + 8} 47 ${cx} 51 C${cx - 8} 47 ${cx - 8} 36 ${cx} 26 Z`}
                          fill="#FFA94D"
                        />
                        <path
                          d={`M${cx} 34 C${cx + 4} 40 ${cx + 4} 46 ${cx} 49 C${cx - 4} 46 ${cx - 4} 40 ${cx} 34 Z`}
                          fill="#FFF3B0"
                        />
                      </g>
                    ) : (
                      <g className="candle-smoke" style={{ animationDelay: `${i * 0.08}s` }}>
                        <path
                          d={`M${cx} 50 Q${cx - 6} 40 ${cx + 2} 30 Q${cx + 8} 22 ${cx - 2} 14`}
                          fill="none"
                          stroke="#B5A4AE"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                        <circle cx={cx + 1} cy="24" r="4" fill="#E3D7DE" opacity="0.7" />
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {!celebrated ? (
            <div className="finale-btns">
              <button type="button" className="btn-primary" onClick={blowAllCandles}>
                <Wind size={17} />
                {content.blowButtonLabel}
              </button>
              <button type="button" className="btn-soft" onClick={() => setStep('wish')}>
                {wishSubmitted ? 'Edit My Wish' : 'Write My Wish First'}
              </button>
            </div>
          ) : (
            <div className="final-message-card">
              <h3>{content.finalTitle}</h3>
              <p>{content.finalMessage}</p>
              <p className="final-message-sig">{content.finalSignature}</p>

              <div className="finale-btns">
                <button type="button" className="btn-soft" onClick={relightCandles}>
                  <Flame size={15} /> Relight Candles
                </button>
                <button type="button" className="btn-primary" onClick={onRestart}>
                  <RotateCcw size={15} /> {content.restartLabel}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="chapter-footer-nav">
        <button type="button" className="btn-soft" onClick={onBack}>
          <ArrowLeft size={15} /> Back
        </button>
        <button type="button" className="btn-primary" onClick={onRestart}>
          <RotateCcw size={15} /> Restart from Chapter 01 <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
};
