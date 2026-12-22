import React, { useEffect, useRef } from 'react';

interface SparkleMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  isHeart: boolean;
}

export const CursorSparkles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const motes: SparkleMote[] = [];
    const palette = ['#F4B8D0', '#E58AB2', '#DCCDF4', '#F8C9DF', '#C45C8B'];
    let lastSpawn = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastSpawn < 55) return;
      lastSpawn = now;
      motes.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 22,
        vy: -12 - Math.random() * 20,
        life: 0,
        maxLife: 0.72 + Math.random() * 0.4,
        size: 2.3 + Math.random() * 2.4,
        color: palette[Math.floor(Math.random() * palette.length)],
        isHeart: false,
      });
      if (motes.length > 75) motes.shift();
    };

    const onClick = (e: PointerEvent) => {
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.35;
        const speed = 28 + Math.random() * 44;
        motes.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 20,
          life: 0,
          maxLife: 0.8 + Math.random() * 0.3,
          size: 4 + Math.random() * 3.2,
          color: palette[i % palette.length],
          isHeart: true,
        });
      }
      if (motes.length > 100) motes.splice(0, motes.length - 100);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onClick, { passive: true });

    let raf = 0;
    let prev = performance.now();

    const drawHeart = (size: number) => {
      ctx.beginPath();
      ctx.moveTo(0, size * 0.32);
      ctx.bezierCurveTo(-size, -size * 0.35, -size * 0.52, -size, 0, -size * 0.38);
      ctx.bezierCurveTo(size * 0.52, -size, size, -size * 0.35, 0, size * 0.32);
      ctx.fill();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.life += dt;
        if (m.life >= m.maxLife) {
          motes.splice(i, 1);
          continue;
        }
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.isHeart) m.vy += 32 * dt;

        const progress = m.life / m.maxLife;
        const alpha = (1 - progress) * 0.68;
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = m.color;
        if (m.isHeart) {
          drawHeart(m.size * (0.92 + progress * 0.2));
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, m.size * (1 - progress * 0.45), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-sparkles" aria-hidden="true" />;
};
