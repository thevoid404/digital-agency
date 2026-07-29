'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface IndustriesGSAPProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export default function IndustriesGSAP({ containerRef }: IndustriesGSAPProps) {
  useGSAP(
    () => {
      const section = containerRef.current;
      if (!section) return;

      const makeST = (trigger: Element) => ({
        trigger,
        start: 'top 85%',
        toggleActions: 'play none none none',
      });

      const label = section.querySelector('[data-industries="label"]');
      const title = section.querySelector('[data-industries="title"]');
      const sub = section.querySelector('[data-industries="sub"]');
      const cards = section.querySelectorAll('[data-industries="card"]');

      if (label) {
        gsap.fromTo(label, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, scrollTrigger: makeST(label) });
      }
      if (title) {
        gsap.fromTo(title, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, scrollTrigger: makeST(title) });
      }
      if (sub) {
        gsap.fromTo(sub, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, scrollTrigger: makeST(sub) });
      }

      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', scrollTrigger: makeST(cards[0]) }
        );
      }
    },
    { scope: containerRef, dependencies: [] }
  );

  return null;
}
