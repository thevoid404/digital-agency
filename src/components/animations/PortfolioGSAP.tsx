'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PortfolioGSAPProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export default function PortfolioGSAP({ containerRef }: PortfolioGSAPProps) {
  useGSAP(
    () => {
      const section = containerRef.current;
      if (!section) return;

      const makeST = (trigger: Element) => ({
        trigger,
        start: 'top 85%',
        toggleActions: 'play none none none',
      });

      const label = section.querySelector('[data-portfolio="label"]');
      const title = section.querySelector('[data-portfolio="title"]');
      const tabs = section.querySelector('[data-portfolio="tabs"]');
      const cards = section.querySelectorAll('[data-portfolio="card"]');

      if (label) {
        gsap.fromTo(label, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, scrollTrigger: makeST(label) });
      }
      if (title) {
        gsap.fromTo(title, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, scrollTrigger: makeST(title) });
      }
      if (tabs) {
        gsap.fromTo(tabs, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, scrollTrigger: makeST(tabs) });
      }

      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out', scrollTrigger: makeST(cards[0]) }
        );
      }
    },
    { scope: containerRef, dependencies: [] }
  );

  return null;
}
