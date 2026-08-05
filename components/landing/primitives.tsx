'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export const WHATSAPP = 'https://wa.me/2349151147804';

export function Icon({
  name,
  className = '',
}: {
  name: string;
  className?: string;
}) {
  return (
    <span aria-hidden='true' className={`ms-icon ${className}`}>
      {name}
    </span>
  );
}

export function Reveal({
  children,
  delay = 0,
  as: Tag = 'div',
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  as?: 'div' | 'li' | 'section' | 'article';
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const Comp = Tag as any;
  return (
    <Comp
      ref={ref as never}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </Comp>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className='inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-brand-taupe'>
      <span className='h-px w-8 bg-brand-terracotta' />
      {children}
    </span>
  );
}
