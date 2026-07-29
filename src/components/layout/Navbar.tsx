'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { NAV_LINKS, SITE } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const navRef = useRef<HTMLElement>(null);

  // Track scroll position for glass effect
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Intersection observer for active section
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = useCallback(
    (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          // Use Lenis if available, otherwise native scroll
          const lenis = (window as unknown as Record<string, unknown>).__lenis as
            | { scrollTo: (el: Element, opts: object) => void }
            | undefined;
          if (lenis) {
            lenis.scrollTo(target, { offset: -80 });
          } else {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
        setMenuOpen(false);
      }
    },
    []
  );

  return (
    <>
      <header
        ref={navRef}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled ? 'glass py-3 shadow-lg shadow-black/20' : 'py-6 bg-transparent'
        )}
        aria-label="Site navigation"
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-brand-500"
            aria-label={`${SITE.name} — home`}
          >
            <LogoMark />
            <span className="font-display font-bold text-xl tracking-tight text-white">
              {SITE.name}
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick(link.href)}
                  className={cn(
                    'relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200',
                    activeSection === link.href
                      ? 'text-white'
                      : 'text-[hsl(215_16%_70%)] hover:text-white'
                  )}
                  aria-current={activeSection === link.href ? 'page' : undefined}
                >
                  {activeSection === link.href && (
                    <span
                      className="absolute inset-0 rounded-full bg-white/8"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              onClick={handleNavClick('#contact')}
              id="nav-cta-btn"
              className="btn btn-primary py-2.5 px-5 text-sm"
            >
              Start a Project
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl glass-light"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span
              className={cn(
                'w-5 h-[1.5px] bg-white transition-all duration-300 origin-center',
                menuOpen && 'rotate-45 translate-y-[3.75px]'
              )}
            />
            <span
              className={cn(
                'w-5 h-[1.5px] bg-white transition-all duration-300',
                menuOpen && 'opacity-0 scale-x-0'
              )}
            />
            <span
              className={cn(
                'w-5 h-[1.5px] bg-white transition-all duration-300 origin-center',
                menuOpen && '-rotate-45 -translate-y-[3.75px]'
              )}
            />
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-500',
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500',
            menuOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />

        {/* Drawer panel */}
        <div
          className={cn(
            'absolute right-0 top-0 bottom-0 w-72 glass flex flex-col pt-24 pb-8 px-6 transition-transform duration-500',
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <ul className="flex flex-col gap-2" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick(link.href)}
                  className={cn(
                    'block px-4 py-3 rounded-xl text-base font-medium transition-colors duration-200',
                    activeSection === link.href
                      ? 'bg-white/8 text-white'
                      : 'text-[hsl(215_16%_70%)] hover:bg-white/5 hover:text-white'
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto">
            <a
              href="#contact"
              onClick={handleNavClick('#contact')}
              className="btn btn-primary w-full justify-center"
            >
              Start a Project
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── Logo mark SVG ─────────────────────────────────────────────────────────── */
function LogoMark() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="hsl(258 80% 70%)" />
          <stop offset="100%" stopColor="hsl(185 80% 58%)" />
        </linearGradient>
      </defs>
      {/* Outer hexagon */}
      <path
        d="M16 2L28.7 9.5V24.5L16 32L3.3 24.5V9.5L16 2Z"
        fill="url(#logo-grad)"
        opacity="0.2"
      />
      {/* Inner N shape */}
      <path
        d="M10 22V10L16 18L22 10V22"
        stroke="url(#logo-grad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
