'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface AgencyIntroGSAPProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export default function AgencyIntroGSAP({ containerRef }: AgencyIntroGSAPProps) {
  useGSAP(
    () => {
      const section = containerRef.current;
      if (!section) return;

      const makeScrollTrigger = (trigger: Element, start = 'top 82%') => ({
        trigger,
        start,
        toggleActions: 'play none none none',
      });

      // ── Label reveal ────────────────────────────────────────────────────
      const label = section.querySelector('[data-intro="label"]');
      if (label) {
        gsap.fromTo(
          label,
          { opacity: 0, x: -24 },
          {
            opacity: 1, x: 0, duration: 0.7, ease: 'power3.out',
            scrollTrigger: makeScrollTrigger(label),
          }
        );
      }

      // ── Headline lines — slide up with skew ──────────────────────────
      const lines = section.querySelectorAll('.intro-line');
      lines.forEach((line, i) => {
        gsap.fromTo(
          line,
          { opacity: 0, y: 80, skewY: 3 },
          {
            opacity: 1, y: 0, skewY: 0,
            duration: 1, ease: 'expo.out',
            delay: i * 0.08,
            scrollTrigger: makeScrollTrigger(line),
          }
        );
      });

      // ── Statement block ──────────────────────────────────────────────
      const statement = section.querySelector('[data-intro="statement"]');
      if (statement) {
        gsap.fromTo(
          statement,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
            scrollTrigger: makeScrollTrigger(statement, 'top 80%'),
          }
        );
      }

      // ── Callout cards stagger ───────────────────────────────────────
      const callout = section.querySelector('[data-intro="callout"]');
      if (callout) {
        gsap.fromTo(
          callout.children,
          { opacity: 0, y: 32, scale: 0.96 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 0.6, stagger: 0.1, ease: 'back.out(1.4)',
            scrollTrigger: makeScrollTrigger(callout, 'top 80%'),
          }
        );
      }

      // ── Pillar cards stagger ────────────────────────────────────────
      const pillars = section.querySelectorAll('.pillar-card');
      gsap.fromTo(
        pillars,
        { opacity: 0, y: 48 },
        {
          opacity: 1, y: 0,
          duration: 0.75, stagger: 0.14, ease: 'power3.out',
          scrollTrigger: makeScrollTrigger(pillars[0], 'top 82%'),
        }
      );
    },
    { scope: containerRef, dependencies: [] }
  );

  return null;
}
