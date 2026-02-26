import { useEffect, useState, useRef } from 'react';

export default function MouseGradient() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const updatePosition = () => {
      setPosition(mouseRef.current);
      rafRef.current = requestAnimationFrame(updatePosition);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-0 transition-opacity duration-300"
      style={{
        left: position.x - 400,
        top: position.y - 400,
        width: 800,
        height: 800,
        background: 'radial-gradient(circle, rgba(94, 234, 212, 0.08) 0%, rgba(94, 234, 212, 0.03) 30%, transparent 70%)',
        opacity: position.x > 0 ? 1 : 0,
      }}
    />
  );
}
