'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SocialProofGSAPProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export default function SocialProofGSAP({ containerRef }: SocialProofGSAPProps) {
  useGSAP(
    () => {
      const section = containerRef.current;
      if (!section) return;

      const makeST = (trigger: Element) => ({
        trigger,
        start: 'top 85%',
        toggleActions: 'play none none none',
      });

      const labelT = section.querySelector('[data-sp="label-t"]');
      const titleT = section.querySelector('[data-sp="title-t"]');
      const cardsT = section.querySelectorAll('[data-sp="card-t"]');

      const labelF = section.querySelector('[data-sp="label-f"]');
      const titleF = section.querySelector('[data-sp="title-f"]');
      const itemsF = section.querySelectorAll('[data-sp="faq-item"]');

      if (labelT) gsap.fromTo(labelT, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, scrollTrigger: makeST(labelT) });
      if (titleT) gsap.fromTo(titleT, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, scrollTrigger: makeST(titleT) });

      if (cardsT.length) {
        gsap.fromTo(
          cardsT,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out', scrollTrigger: makeST(cardsT[0]) }
        );
      }

      if (labelF) gsap.fromTo(labelF, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, scrollTrigger: makeST(labelF) });
      if (titleF) gsap.fromTo(titleF, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, scrollTrigger: makeST(titleF) });

      if (itemsF.length) {
        gsap.fromTo(
          itemsF,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out', scrollTrigger: makeST(itemsF[0]) }
        );
      }
    },
    { scope: containerRef, dependencies: [] }
  );

  return null;
}
