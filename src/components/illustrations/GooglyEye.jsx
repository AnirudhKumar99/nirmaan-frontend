import { useEffect, useRef, useState } from 'react';

export function Hand({ x, y, color, scale = 1, isLeft = true }) {
  const rotate = isLeft ? 'rotate(15)' : 'rotate(-15)';
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) ${rotate}`}>
      <circle cx="0" cy="4" r="6" fill={color} />
      <rect x="-6" y="-6" width="3" height="12" rx="1.5" fill={color} />
      <rect x="-2" y="-8" width="3" height="14" rx="1.5" fill={color} />
      <rect x="2" y="-7" width="3" height="13" rx="1.5" fill={color} />
      <rect x="6" y="-3" width="3" height="10" rx="1.5" fill={color} />
    </g>
  );
}

export default function GooglyEye({ cx, cy, scleraR = 4, pupilR = 2 }) {
  const scleraRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const maxMove = Math.max(0.5, scleraR - pupilR);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const el = scleraRef.current;
      if (!el) return;
      const ctm = el.getScreenCTM();
      if (!ctm) return;

      const inv = ctm.inverse();
      const localX = inv.a * e.clientX + inv.c * e.clientY + inv.e;
      const localY = inv.b * e.clientX + inv.d * e.clientY + inv.f;

      const dx = localX - cx;
      const dy = localY - cy;
      const distance = Math.hypot(dx, dy);
      if (distance === 0) {
        setOffset({ x: 0, y: 0 });
        return;
      }

      const moveDist = Math.min(distance / 12, maxMove);
      setOffset({
        x: (dx / distance) * moveDist,
        y: (dy / distance) * moveDist,
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cx, cy, maxMove]);

  return (
    <g>
      <circle ref={scleraRef} cx={cx} cy={cy} r={scleraR} fill="#fff" />
      <circle cx={cx + offset.x} cy={cy + offset.y} r={pupilR} fill="#000" />
    </g>
  );
}
