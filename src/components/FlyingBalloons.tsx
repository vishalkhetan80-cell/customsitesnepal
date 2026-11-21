import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';

interface BalloonItem {
  id: number;
  x: number;
  speed: number;
  swaySpeed: number;
  scale: number;
  color: string;
  delay: number;
}

interface FlyingBalloonsProps {
  active: boolean;
}

export const FlyingBalloons: React.FC<FlyingBalloonsProps> = ({ active }) => {
  const [balloons, setBalloons] = useState<BalloonItem[]>([]);

  useEffect(() => {
    if (!active) {
      setBalloons([]);
      return;
    }

    const colors = [
      '#f59e0b', // amber
      '#ec4899', // pink
      '#3b82f6', // blue
      '#10b981', // emerald
      '#8b5cf6', // purple
      '#f43f5e', // rose
      '#eab308', // gold
    ];

    const initial: BalloonItem[] = Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      x: 5 + (i * 92) / 14 + (Math.random() * 4 - 2),
      speed: 12 + Math.random() * 8, // seconds to float up
      swaySpeed: 2 + Math.random() * 2,
      scale: 0.8 + Math.random() * 0.45,
      color: colors[i % colors.length],
      delay: -(Math.random() * 15),
    }));

    setBalloons(initial);
  }, [active]);

  const popBalloon = (e: React.MouseEvent, id: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 25,
      spread: 60,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ['#f59e0b', '#ec4899', '#3b82f6', '#10b981', '#ffffff']
    });

    setBalloons(prev => prev.filter(b => b.id !== id));
  };

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {balloons.map((b) => (
        <div
          key={b.id}
          className="absolute pointer-events-auto cursor-pointer transition-transform hover:scale-110"
          style={{
            left: `${b.x}%`,
            animation: `balloonFloat ${b.speed}s linear infinite`,
            animationDelay: `${b.delay}s`,
            transform: `scale(${b.scale})`,
          }}
          onClick={(e) => popBalloon(e, b.id)}
          title="Click to pop!"
        >
          {/* Balloon Body */}
          <div
            className="w-14 h-18 rounded-[50%_50%_50%_50%_/_40%_40%_60%_60%] relative shadow-lg"
            style={{
              backgroundColor: b.color,
              boxShadow: `inset -6px -6px 12px rgba(0,0,0,0.25), inset 6px 6px 12px rgba(255,255,255,0.4), 0 10px 20px rgba(0,0,0,0.15)`
            }}
          >
            {/* Gloss reflection */}
            <div className="absolute top-2 left-2.5 w-3.5 h-6 rounded-full bg-white/40 rotate-[-25deg] filter blur-[0.5px]" />
            
            {/* Knot */}
            <div 
              className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2 rounded-sm"
              style={{ backgroundColor: b.color, filter: 'brightness(0.8)' }}
            />
          </div>

          {/* String */}
          <svg className="w-8 h-20 -mt-0.5 overflow-visible opacity-70" viewBox="0 0 30 80">
            <path
              d="M 15 0 Q 25 25 15 50 T 15 80"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="1.2"
              className="animate-sway origin-top"
            />
          </svg>
        </div>
      ))}

      <style>{`
        @keyframes balloonFloat {
          0% {
            transform: translateY(110vh) rotate(0deg);
            opacity: 0.95;
          }
          50% {
            transform: translateY(45vh) rotate(3deg);
          }
          100% {
            transform: translateY(-20vh) rotate(-3deg);
            opacity: 0.9;
          }
        }
      `}</style>
    </div>
  );
};
