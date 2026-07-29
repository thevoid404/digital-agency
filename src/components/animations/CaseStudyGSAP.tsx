'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CaseStudyGSAPProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export default function CaseStudyGSAP({ containerRef }: CaseStudyGSAPProps) {
  useGSAP(
    () => {
      const section = containerRef.current;
      if (!section) return;

      gsap.fromTo(
        section.children[0],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          },
        }
      );
    },
    { scope: containerRef, dependencies: [] }
  );

  return null;
}
