'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface MetricsGSAPProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export default function MetricsGSAP({ containerRef }: MetricsGSAPProps) {
  useGSAP(
    () => {
      const section = containerRef.current;
      if (!section) return;

      const makeST = (trigger: Element) => ({
        trigger,
        start: 'top 85%',
        toggleActions: 'play none none none',
      });

      const label = section.querySelector('[data-metrics="label"]');
      const title = section.querySelector('[data-metrics="title"]');
      const sub = section.querySelector('[data-metrics="sub"]');
      const cards = section.querySelectorAll('[data-metrics="card"]');
      const pillarsTitle = section.querySelector('[data-metrics="pillars-title"]');
      const pillars = section.querySelectorAll('[data-metrics="pillar"]');

      if (label) {
        gsap.fromTo(label, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, scrollTrigger: makeST(label) });
      }
      if (title) {
        gsap.fromTo(title, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, scrollTrigger: makeST(title) });
      }
      if (sub) {
        gsap.fromTo(sub, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, scrollTrigger: makeST(sub) });
      }

      // Counter numbers increment on scroll
      cards.forEach((card) => {
        const counterEl = card.querySelector<HTMLElement>('.metric-counter');
        if (!counterEl) return;

        const targetVal = parseFloat(counterEl.getAttribute('data-counter-val') || '0');
        const isDecimal = counterEl.getAttribute('data-counter-decimal') === 'true';

        const obj = { val: 0 };

        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              onEnter: () => {
                gsap.to(obj, {
                  val: targetVal,
                  duration: 2,
                  ease: 'power2.out',
                  onUpdate: () => {
                    counterEl.innerText = isDecimal ? obj.val.toFixed(1) : Math.floor(obj.val).toString();
                  },
                });
              },
            },
          }
        );
      });

      if (pillarsTitle) {
        gsap.fromTo(pillarsTitle, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, scrollTrigger: makeST(pillarsTitle) });
      }

      if (pillars.length) {
        gsap.fromTo(
          pillars,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out', scrollTrigger: makeST(pillars[0]) }
        );
      }
    },
    { scope: containerRef, dependencies: [] }
  );

  return null;
}
