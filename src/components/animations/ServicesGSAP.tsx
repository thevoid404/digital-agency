'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ServicesGSAPProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export default function ServicesGSAP({ containerRef }: ServicesGSAPProps) {
  useGSAP(
    () => {
      const section = containerRef.current;
      if (!section) return;

      const makeST = (trigger: Element) => ({
        trigger,
        start: 'top 85%',
        toggleActions: 'play none none none',
      });

      const label = section.querySelector('[data-services="label"]');
      const title = section.querySelector('[data-services="title"]');
      const sub = section.querySelector('[data-services="sub"]');
      const cards = section.querySelectorAll('[data-services="card"]');

      if (label) {
        gsap.fromTo(
          label,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out', scrollTrigger: makeST(label) }
        );
      }

      if (title) {
        gsap.fromTo(
          title,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: makeST(title) }
        );
      }

      if (sub) {
        gsap.fromTo(
          sub,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: makeST(sub) }
        );
      }

      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 50, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: makeST(cards[0]),
          }
        );
      }
    },
    { scope: containerRef, dependencies: [] }
  );

  return null;
}
