'use client';

import { useRef, useEffect, ReactNode, HTMLAttributes } from 'react';

interface HorizontalScrollSectionProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  height?: string;
  title?: string;
  textColor?: string;
}

export default function HorizontalScrollSection({
  children,
  height,
  title,
  ...props
}: HorizontalScrollSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    let currentProgress = 0;
    let targetProgress = 0;

    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    const animate = () => {
      currentProgress = lerp(currentProgress, targetProgress, 0.1);

      if (
        Math.abs(currentProgress - targetProgress) > 0.001 ||
        currentProgress !== targetProgress
      ) {
        const trackWidth = track.scrollWidth - window.innerWidth;
        track.style.transform = `translate3d(${-trackWidth *
          currentProgress}px, 0, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const sectionTop = rect.top;
      const sectionHeight = rect.height - windowHeight;

      let progress = -sectionTop / sectionHeight;
      progress = Math.max(0, Math.min(1, progress));

      targetProgress = progress;
    };

    rafRef.current = requestAnimationFrame(animate);

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative text-${props.textColor || 'black'}`}
      style={{ height }}
      {...props}
    >
      <div className="sticky top-0 overflow-hidden flex flex-col justify-center">
        {title && (
          <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 text-[50px] md:text-[100px] lg:text-[180px] text-center font-bold text-gray-100 whitespace-nowrap pointer-events-none select-none z-0">
            {title}
          </div>
        )}

        <div
          ref={trackRef}
          className="flex gap-8 px-6 lg:px-12 will-change-transform"
          style={{ transform: 'translate3d(0, 0, 0)' }}
        >
          {children}
          <div className="shrink-0 w-screen" />
        </div>
      </div>
    </section>
  );
}
