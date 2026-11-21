import React, { useEffect, useRef } from 'react';

interface FlyingHeartsProps {
  active: boolean;
  color?: string;
}

interface HeartParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
}

export const FlyingHearts: React.FC<FlyingHeartsProps> = ({ active, color = '#f43f5e' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const colors = [color, '#fb7185', '#fda4af', '#f43f5e', '#ec4899', '#be123c'];
    const heartCount = Math.min(35, Math.floor(width / 35));
    const hearts: HeartParticle[] = [];

    const createHeart = (initialY?: number): HeartParticle => ({
      x: Math.random() * width,
      y: initialY !== undefined ? initialY : height + Math.random() * 50,
      size: 14 + Math.random() * 18,
      speedY: 1 + Math.random() * 2,
      speedX: (Math.random() - 0.5) * 1.2,
      opacity: 0.3 + Math.random() * 0.6,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.04,
      color: colors[Math.floor(Math.random() * colors.length)],
    });

    for (let i = 0; i < heartCount; i++) {
      hearts.push(createHeart(Math.random() * height));
    }

    const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rot: number, color: string, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;

      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
      ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.4, 0, size);
      ctx.bezierCurveTo(0, (size + topCurveHeight) / 1.4, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
      ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
      ctx.closePath();
      ctx.fill();

      // subtle glow
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < hearts.length; i++) {
        const h = hearts[i];
        h.y -= h.speedY;
        h.x += Math.sin(h.y * 0.02) * 0.8 + h.speedX;
        h.rotation += h.rotationSpeed;

        if (h.y < -50) {
          hearts[i] = createHeart();
        }

        drawHeart(ctx, h.x, h.y, h.size, h.rotation, h.color, h.opacity);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [active, color]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-20"
      style={{ opacity: 0.9 }}
    />
  );
};
