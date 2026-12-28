import { useEffect, useRef } from 'react';

export function SketchBot({ variant = 'orange' }: { variant?: 'orange' | 'green' | 'blue' }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = Math.max(-3, Math.min(3, (event.clientX - rect.left - rect.width / 2) / 45));
      const y = Math.max(-3, Math.min(3, (event.clientY - rect.top - rect.height / 2) / 45));
      el.style.setProperty('--look-x', x + 'px');
      el.style.setProperty('--look-y', y + 'px');
      if (variant === 'orange') {
        const dx = event.clientX - rect.left - rect.width / 2;
        const dy = event.clientY - rect.top - rect.height / 2;
        const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / 200);
        el.style.setProperty('--bot-lean', Math.max(-17, Math.min(17, dx / 5)) * proximity + 'deg');
        el.style.setProperty('--bot-slide', Math.max(-20, Math.min(20, dx / 3)) * proximity + 'px');
        el.style.setProperty('--bot-lift', -18 * proximity + 'px');
        el.dataset.near = proximity > .2 ? 'true' : 'false';
      }
    };
    let resetTimer = 0;
    const touch = (event: PointerEvent) => {
      handleMove(event);
      if (event.pointerType === 'touch') {
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          const el = ref.current;
          if (!el) return;
          el.dataset.near = 'false';
          el.style.setProperty('--bot-lean', '0deg');
          el.style.setProperty('--bot-slide', '0px');
          el.style.setProperty('--bot-lift', '0px');
        }, 700);
      }
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', touch, { passive: true });
    return () => { window.removeEventListener('pointermove', handleMove); window.removeEventListener('pointerdown', touch); window.clearTimeout(resetTimer); };
  }, [variant]);
  const color = variant === 'green' ? '#b8d9a7' : variant === 'blue' ? '#b9dbe7' : '#f7ae77';
  return (
    <svg ref={ref} className="sketch-bot" viewBox="0 0 100 100" role="presentation" aria-hidden="true">
      <ellipse cx="50" cy="89" rx="28" ry="5" fill="#3b2e251c" />
      <path d="M39 71L36 86M61 71L64 86M32 86h12M56 86h13" stroke="#3e352c" strokeWidth="4" strokeLinecap="round" fill="none"/>
      <path d="M35 65 Q25 72 18 62M65 65 Q76 72 84 60" stroke="#3e352c" strokeWidth="4" strokeLinecap="round" fill="none"/>
      <rect x="30" y="57" width="40" height="23" rx="10" fill={color} stroke="#3e352c" strokeWidth="3"/>
      <circle cx="49" cy="69" r="4" fill="#fff6df" stroke="#3e352c" strokeWidth="2"/>
      <g className="bot-head">
        <path d="M48 17V9" stroke="#3e352c" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="48" cy="7" r="4" fill={color} stroke="#3e352c" strokeWidth="2.5"/>
        <rect x="11" y="27" width="15" height="26" rx="7" fill={color} stroke="#3e352c" strokeWidth="3"/>
        <rect x="74" y="27" width="15" height="26" rx="7" fill={color} stroke="#3e352c" strokeWidth="3"/>
        <rect x="19" y="17" width="62" height="47" rx="16" fill="#fffdf2" stroke="#3e352c" strokeWidth="3"/>
        <rect x="26" y="24" width="48" height="31" rx="12" fill="#423b31"/>
        <g className="bot-eyes" fill="#fff3d9"><rect x="35" y="33" width="7" height="13" rx="3.5"/><rect x="58" y="33" width="7" height="13" rx="3.5"/></g>
        <path d="M46 50q4 3 8 0" stroke="#f7ae77" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <path d="M26 29l5-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".55"/>
      </g>
    </svg>
  );
}
