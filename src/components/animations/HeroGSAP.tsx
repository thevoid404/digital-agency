'use client';

import { useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroGSAPProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

/**
 * HeroGSAP — isolated client component that owns all GSAP/ScrollTrigger
 * animations for the Hero section.
 * IMPORTANT: Scoped to containerRef; ScrollTrigger triggers use the element
 * directly (not data-attribute selectors that would miss the root element).
 */
export default function HeroGSAP({ containerRef }: HeroGSAPProps) {
  useGSAP(
    () => {
      const section = containerRef.current;
      if (!section) return;

      // ─── Lenis → ScrollTrigger proxy (set up before any ScrollTriggers) ──
      const lenis = (window as unknown as Record<string, unknown>).__lenis as
        | { on: (event: string, cb: () => void) => void; off: (event: string, cb: () => void) => void }
        | undefined;

      const updateST = () => ScrollTrigger.update();

      if (lenis) {
        lenis.on('scroll', updateST);
        ScrollTrigger.scrollerProxy(document.documentElement, {
          scrollTop(value?: number) {
            if (arguments.length && value !== undefined) {
              document.documentElement.scrollTop = value;
            }
            return window.scrollY;
          },
          getBoundingClientRect() {
            return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
          },
        });
      }

      // ─── Entrance timeline ───────────────────────────────────────────────
      const tl = gsap.timeline({ delay: 0.15 });

      // Badge pill
      tl.fromTo(
        section.querySelector('[data-hero="badge"]'),
        { opacity: 0, y: 20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.7)' }
      );

      // Headline words — staggered
      tl.fromTo(
        section.querySelectorAll('[data-hero="headline"] .word'),
        { opacity: 0, y: 60, skewY: 4 },
        { opacity: 1, y: 0, skewY: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out' },
        '-=0.3'
      );

      // Sub-headline
      tl.fromTo(
        section.querySelector('[data-hero="sub"]'),
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      );

      // CTA buttons
      tl.fromTo(
        section.querySelectorAll('[data-hero="cta"] > *'),
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.12, ease: 'back.out(1.4)' },
        '-=0.4'
      );

      // Metrics items
      tl.fromTo(
        section.querySelectorAll('[data-hero="metrics"] > *'),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' },
        '-=0.3'
      );

      // Scroll indicator
      tl.fromTo(
        section.querySelector('[data-hero="scroll-indicator"]'),
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.2'
      );

      // ─── Scroll-driven parallax ──────────────────────────────────────────
      const content = section.querySelector('[data-hero="content"]');
      const orb1    = section.querySelector('[data-hero="orb-1"]');
      const orb2    = section.querySelector('[data-hero="orb-2"]');

      if (content) {
        gsap.to(content, {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2,
          },
        });

        // Fade hero content out as we scroll away
        gsap.to(content, {
          opacity: 0,
          ease: 'power2.in',
          scrollTrigger: {
            trigger: section,
            start: '60% top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      if (orb1) {
        gsap.to(orb1, {
          y: -80, x: 30,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 2,
          },
        });
      }

      if (orb2) {
        gsap.to(orb2, {
          y: -50, x: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      }

      ScrollTrigger.refresh();

      // Cleanup lenis listener on unmount
      return () => {
        if (lenis) lenis.off('scroll', updateST);
      };
    },
    { scope: containerRef, dependencies: [] }
  );

  // Scroll indicator bounce loop (runs independently after mount)
  useEffect(() => {
    const section = containerRef.current;
    if (!section) return;

    const el = section.querySelector('[data-hero="scroll-indicator"]');
    if (!el) return;

    const anim = gsap.to(el, {
      y: 8,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      delay: 2.5,
    });

    return () => { anim.kill(); };
  }, [containerRef]);

  return null;
}
