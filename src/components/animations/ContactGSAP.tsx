'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ContactGSAPProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export default function ContactGSAP({ containerRef }: ContactGSAPProps) {
  useGSAP(
    () => {
      const section = containerRef.current;
      if (!section) return;

      const makeST = (trigger: Element) => ({
        trigger,
        start: 'top 85%',
        toggleActions: 'play none none none',
      });

      const status = section.querySelector('[data-contact="status"]');
      const title = section.querySelector('[data-contact="title"]');
      const sub = section.querySelector('[data-contact="sub"]');
      const info = section.querySelector('[data-contact="info"]');
      const form = section.querySelector('[data-contact="form"]');

      if (status) gsap.fromTo(status, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, scrollTrigger: makeST(status) });
      if (title) gsap.fromTo(title, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, scrollTrigger: makeST(title) });
      if (sub) gsap.fromTo(sub, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, scrollTrigger: makeST(sub) });
      if (info) gsap.fromTo(info, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, scrollTrigger: makeST(info) });
      if (form) gsap.fromTo(form, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', scrollTrigger: makeST(form) });
    },
    { scope: containerRef, dependencies: [] }
  );

  return null;
}
