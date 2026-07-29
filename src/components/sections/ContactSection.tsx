'use client';

import { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { SITE } from '@/lib/constants';

const ContactGSAP = dynamic(
  () => import('@/components/animations/ContactGSAP'),
  { ssr: false }
);

const PROJECT_TYPES = [
  'Full-Stack Web App',
  'SaaS Development',
  'AI Agent / RAG Pipeline',
  'AI & Business Automation',
  'Mobile App (iOS/Android)',
  'Custom Software / API Integration',
];

const BUDGET_RANGES = ['$10k - $25k', '$25k - $50k', '$50k - $100k', '$100k+'];
const TIMELINES = ['1 - 2 Months', '2 - 4 Months', '4+ Months'];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<string>('$25k - $50k');
  const [selectedTimeline, setSelectedTimeline] = useState<string>('2 - 4 Months');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const toggleService = (type: string) => {
    setSelectedServices((prev) =>
      prev.includes(type) ? prev.filter((s) => s !== type) : [...prev, type]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('submitting');
    // Direct frontend external API handler simulation (e.g. Resend / Formspree / Webhook)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus('success');
      setFormData({ name: '', email: '', company: '', message: '' });
      setSelectedServices([]);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact and project quote request"
      className="relative py-32 lg:py-44 bg-[hsl(230_14%_4%)] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(258 80% 56% / 0.08) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Headline & Status */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div data-contact="status" className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 opacity-0">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono font-medium text-emerald-300">
                  🟢 Available for Q3/Q4 Projects
                </span>
              </div>

              <h2 data-contact="title" className="font-display text-display font-black text-white mb-6 leading-tight opacity-0">
                Let&apos;s Build Something <span className="gradient-brand-text">Extraordinary</span>.
              </h2>

              <p data-contact="sub" className="text-lg text-[hsl(215_16%_70%)] leading-relaxed mb-10 opacity-0">
                Have a project in mind or need technical guidance? Tell us about your goals and our engineering team will get back to you within 24 hours.
              </p>

              <div data-contact="info" className="space-y-6 opacity-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center text-[hsl(185_80%_58%)]">
                    ✉
                  </div>
                  <div>
                    <p className="text-xs text-[hsl(215_16%_50%)] uppercase tracking-wider font-mono">Email Us</p>
                    <a href={`mailto:${SITE.email}`} className="text-sm font-bold text-white hover:text-[hsl(185_80%_58%)] transition-colors">
                      {SITE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center text-[hsl(258_80%_70%)]">
                    📍
                  </div>
                  <div>
                    <p className="text-xs text-[hsl(215_16%_50%)] uppercase tracking-wider font-mono">Headquarters</p>
                    <p className="text-sm font-bold text-white">{SITE.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block pt-12">
              <p className="text-xs text-[hsl(215_16%_45%)] font-mono">
                Strict Privacy Guarantee • NDAs Available Upon Request
              </p>
            </div>
          </div>

          {/* Right Column: Quote Form */}
          <div className="lg:col-span-7">
            <div data-contact="form" className="rounded-3xl p-8 lg:p-10 glass border border-white/10 opacity-0">
              {status === 'success' ? (
                <div className="py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-3xl mx-auto mb-6">
                    ✓
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white mb-2">
                    Project Request Received!
                  </h3>
                  <p className="text-sm text-[hsl(215_16%_70%)] max-w-md mx-auto">
                    Thank you for reaching out. An engineering lead will review your project parameters and contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Step 1: Project Type */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[hsl(215_16%_70%)] mb-3">
                      1. Select Project Type (Select all that apply)
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {PROJECT_TYPES.map((type) => {
                        const isSelected = selectedServices.includes(type);
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => toggleService(type)}
                            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                              isSelected
                                ? 'bg-[hsl(258_80%_56%)] text-white shadow-lg shadow-purple-500/30'
                                : 'glass-light text-[hsl(215_16%_80%)] hover:bg-white/10'
                            }`}
                          >
                            {isSelected ? '✓ ' : '+ '}
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Budget Range */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[hsl(215_16%_70%)] mb-3">
                      2. Estimated Budget
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {BUDGET_RANGES.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setSelectedBudget(b)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-mono text-center transition-all duration-200 ${
                            selectedBudget === b
                              ? 'bg-white text-[hsl(230_14%_4%)] font-bold shadow-md'
                              : 'glass-light text-[hsl(215_16%_70%)] hover:text-white'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 3: Timeline */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[hsl(215_16%_70%)] mb-3">
                      3. Target Timeline
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {TIMELINES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSelectedTimeline(t)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-mono text-center transition-all duration-200 ${
                            selectedTimeline === t
                              ? 'bg-[hsl(185_80%_52%)] text-black font-bold shadow-md'
                              : 'glass-light text-[hsl(215_16%_70%)] hover:text-white'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 4: Contact Fields */}
                  <div className="space-y-4 pt-4 border-t border-white/6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          required
                          placeholder="Your Name *"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl glass text-sm text-white placeholder-[hsl(215_16%_45%)] border border-white/10 focus:border-[hsl(258_80%_56%)] focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <input
                          type="email"
                          required
                          placeholder="Email Address *"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl glass text-sm text-white placeholder-[hsl(215_16%_45%)] border border-white/10 focus:border-[hsl(258_80%_56%)] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <input
                        type="text"
                        placeholder="Company / Organization"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl glass text-sm text-white placeholder-[hsl(215_16%_45%)] border border-white/10 focus:border-[hsl(258_80%_56%)] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <textarea
                        required
                        rows={4}
                        placeholder="Project Summary & Goals *"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl glass text-sm text-white placeholder-[hsl(215_16%_45%)] border border-white/10 focus:border-[hsl(258_80%_56%)] focus:outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn btn-primary w-full py-4 text-base font-bold tracking-wide"
                  >
                    {status === 'submitting' ? 'Submitting Request...' : 'Send Proposal Request →'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <ContactGSAP containerRef={sectionRef} />
    </section>
  );
}
