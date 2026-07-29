'use client';

import { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { TESTIMONIALS, FAQS } from '@/lib/constants';

const SocialProofGSAP = dynamic(
  () => import('@/components/animations/SocialProofGSAP'),
  { ssr: false }
);

export default function SocialProofSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="social-proof"
      aria-label="Client testimonials and FAQs"
      className="relative py-32 lg:py-44 bg-[hsl(228_14%_6%)] border-t border-white/6 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Testimonials */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div data-sp="label-t" className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6 opacity-0">
              <span className="w-2 h-2 rounded-full bg-[hsl(185_80%_52%)] animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(185_80%_58%)]">
                Client Trust & Verification
              </span>
            </div>
            <h2 data-sp="title-t" className="font-display text-display font-black text-white mb-6 leading-tight opacity-0">
              What Tech Leaders Say <span className="gradient-brand-text">About Nexus Studio</span>.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                data-sp="card-t"
                className="rounded-3xl p-8 glass border border-white/6 flex flex-col justify-between opacity-0 hover:border-white/20 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-6 text-sm">
                    {'★'.repeat(t.rating)}
                  </div>
                  <p className="text-sm text-[hsl(215_16%_80%)] leading-relaxed italic mb-8">
                    &quot;{t.quote}&quot;
                  </p>
                </div>

                <div className="pt-6 border-t border-white/6 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full gradient-brand flex items-center justify-center font-bold text-xs text-white">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-white">
                      {t.author}
                    </h3>
                    <p className="text-xs text-[hsl(215_16%_60%)]">
                      {t.role}, <span className="text-white">{t.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div id="faq" className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div data-sp="label-f" className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6 opacity-0">
              <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(258_80%_70%)]">
                Got Questions?
              </span>
            </div>
            <h2 data-sp="title-f" className="font-display text-3xl md:text-4xl font-black text-white mb-4 opacity-0">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  data-sp="faq-item"
                  className="rounded-2xl glass border border-white/6 overflow-hidden opacity-0"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-display font-bold text-lg text-white hover:text-[hsl(185_80%_58%)] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className="text-xl font-mono text-[hsl(258_80%_70%)]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[hsl(215_16%_70%)] leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <SocialProofGSAP containerRef={sectionRef} />
    </section>
  );
}
