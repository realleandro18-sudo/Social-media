import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealState = 'visible' | 'above' | 'below';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
  delayClass?: '' | 'delay-75' | 'delay-100' | 'delay-150' | 'delay-200' | 'delay-300';
}

export function ScrollReveal({
  children,
  className = '',
  wrapperClassName = '',
  delayClass = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>('visible');

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setState('visible');
      return;
    }

    const rect = node.getBoundingClientRect();
    const initiallyInView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!initiallyInView) {
      setState(rect.top < 0 ? 'above' : 'below');
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState('visible');
          } else {
            setState(entry.boundingClientRect.top < 0 ? 'above' : 'below');
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: '0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={wrapperClassName}>
      <div
        data-state={state}
        className={`scroll-reveal ${state === 'visible' ? delayClass : 'delay-0'} ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
