import { ReactNode } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

interface RevealProps {
  children: ReactNode;
  /** Stagger delay in milliseconds for sequenced reveals */
  delay?: number;
  className?: string;
}

/**
 * Wrapper that fades + slides its children up when scrolled into view.
 * CSS-only transitions (transform/opacity) keep this GPU-friendly.
 */
export default function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
