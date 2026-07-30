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
 *
 * TUNING NOTES (premium/snappy pass):
 * - Skew and scale ranges reduced across entrance + interactions so motion
 *   reads as "tight" rather than "rubbery".
 * - Easing swapped from expo/long-elastic to power4/short-elastic for a
 *   faster settle with just a hint of overshoot.
 * - Drag + magnetic hover ranges shrunk so the effect stays contained to a
 *   small area around the word instead of a big stretchy throw.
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

      // ─── Interactive Elastic Drag & Magnetic Hover State ──────────────────
      let entranceComplete = false;

      // ─── Entrance timeline ───────────────────────────────────────────────
      const tl = gsap.timeline({
        delay: 0.1,
        onComplete: () => {
          entranceComplete = true;
          // Set parent wrapper overflow to visible so stretch and skew are not clipped
          section.querySelectorAll('[data-hero="headline"] .word').forEach((word) => {
            if (word.parentElement) {
              word.parentElement.style.overflow = 'visible';
            }
          });
        },
      });

      // Badge pill — subtle overshoot, quick
      tl.fromTo(
        section.querySelector('[data-hero="badge"]'),
        { opacity: 0, y: 14, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.2)' }
      );

      // Headline words — staggered, tighter skew, faster settle
      tl.fromTo(
        section.querySelectorAll('[data-hero="headline"] .word'),
        { opacity: 0, y: 32, skewY: 2 },
        { opacity: 1, y: 0, skewY: 0, duration: 0.65, stagger: 0.045, ease: 'power4.out' },
        '-=0.25'
      );

      // Sub-headline
      tl.fromTo(
        section.querySelector('[data-hero="sub"]'),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
        '-=0.4'
      );

      // CTA buttons
      tl.fromTo(
        section.querySelectorAll('[data-hero="cta"] > *'),
        { opacity: 0, y: 12, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.08, ease: 'back.out(1.5)' },
        '-=0.3'
      );

      // Metrics items
      tl.fromTo(
        section.querySelectorAll('[data-hero="metrics"] > *'),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out' },
        '-=0.2'
      );

      // Scroll indicator
      tl.fromTo(
        section.querySelector('[data-hero="scroll-indicator"]'),
        { opacity: 0, y: -6 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
        '-=0.15'
      );

      // ─── Scroll-driven parallax ──────────────────────────────────────────
      const content = section.querySelector('[data-hero="content"]');
      const orb1 = section.querySelector('[data-hero="orb-1"]');
      const orb2 = section.querySelector('[data-hero="orb-2"]');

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

      // ─── Interactive Elastic Drag & Magnetic Hover implementation ─────────
      const words = section.querySelectorAll<HTMLElement>('[data-hero="headline"] .word');

      const wordListeners: Array<{
        word: HTMLElement;
        onMouseDown: (e: MouseEvent) => void;
        onMouseMove: (e: MouseEvent) => void;
        onMouseLeave: () => void;
        cleanupWindow: () => void;
      }> = [];

      words.forEach((word) => {
        let isDragging = false;
        let startX = 0;
        let startY = 0;

        const onMouseDown = (e: MouseEvent) => {
          if (!entranceComplete || e.button !== 0) return;
          isDragging = true;
          startX = e.clientX;
          startY = e.clientY;

          document.body.style.cursor = 'grabbing';
          word.style.cursor = 'grabbing';
          e.preventDefault();

          window.addEventListener('mousemove', onWindowMouseMove);
          window.addEventListener('mouseup', onWindowMouseUp);
        };

        const onWindowMouseMove = (e: MouseEvent) => {
          if (!isDragging) return;
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Smaller drag space + smaller factor = motion stays contained,
          // doesn't feel like it's being stretched across the viewport.
          const maxDrag = 120;
          const dragFactor = 0.18;
          const x = dx * dragFactor;
          const y = dy * dragFactor;

          const intensity = Math.min(dist / maxDrag, 1);
          const scale = 1 + intensity * 0.035; // max scale 1.035
          const skewX = (dx / maxDrag) * 6;     // max 6deg skew
          const skewY = (dy / maxDrag) * 4;     // max 4deg skew

          gsap.to(word, {
            x,
            y,
            scale,
            skewX,
            skewY,
            duration: 0.1,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        };

        const onWindowMouseUp = () => {
          if (!isDragging) return;
          isDragging = false;

          document.body.style.cursor = '';
          word.style.cursor = '';

          window.removeEventListener('mousemove', onWindowMouseMove);
          window.removeEventListener('mouseup', onWindowMouseUp);

          // Quick settle with just a small tail of bounce, not a long wobble.
          gsap.to(word, {
            x: 0,
            y: 0,
            scale: 1,
            skewX: 0,
            skewY: 0,
            duration: 0.65,
            ease: 'elastic.out(1, 0.45)',
            overwrite: 'auto',
          });
        };

        const onMouseMove = (e: MouseEvent) => {
          if (!entranceComplete || isDragging) return;

          const rect = word.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const dx = e.clientX - centerX;
          const dy = e.clientY - centerY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const range = 140;
          if (dist < range) {
            const force = (range - dist) / range; // 0 to 1
            const x = dx * force * 0.08;
            const y = dy * force * 0.08;
            const scale = 1 + force * 0.02;
            const skewX = (dx / range) * force * 4;
            const skewY = (dy / range) * force * 3;

            gsap.to(word, {
              x,
              y,
              scale,
              skewX,
              skewY,
              duration: 0.22,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          }
        };

        const onMouseLeave = () => {
          if (isDragging) return;
          gsap.to(word, {
            x: 0,
            y: 0,
            scale: 1,
            skewX: 0,
            skewY: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.5)',
            overwrite: 'auto',
          });
        };

        word.addEventListener('mousedown', onMouseDown);
        word.addEventListener('mousemove', onMouseMove);
        word.addEventListener('mouseleave', onMouseLeave);

        wordListeners.push({
          word,
          onMouseDown,
          onMouseMove,
          onMouseLeave,
          cleanupWindow: () => {
            window.removeEventListener('mousemove', onWindowMouseMove);
            window.removeEventListener('mouseup', onWindowMouseUp);
          },
        });
      });

      // Cleanup lenis and interaction listeners on unmount
      return () => {
        if (lenis) lenis.off('scroll', updateST);
        wordListeners.forEach(({ word, onMouseDown, onMouseMove, onMouseLeave, cleanupWindow }) => {
          word.removeEventListener('mousedown', onMouseDown);
          word.removeEventListener('mousemove', onMouseMove);
          word.removeEventListener('mouseleave', onMouseLeave);
          cleanupWindow();
        });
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
      y: 6,
      duration: 1.1,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      delay: 2.2,
    });

    return () => { anim.kill(); };
  }, [containerRef]);

  return null;
}