import { useRef } from 'react';
import './TiltedCard.css';

export default function TiltedCard({
  children,
  className = '',
}) {
  const ref = useRef(null);

  const handlePointerMove = (event) => {
    const card = ref.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    card.style.setProperty('--tilt-glow-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--tilt-glow-y', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      className={`tilted-card ${className}`}
      onPointerMove={handlePointerMove}
    >
      <div className="tilted-card-plane">{children}</div>
    </div>
  );
}
