import type { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import AgencyIntroSection from '@/components/sections/AgencyIntroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import MetricsSection from '@/components/sections/MetricsSection';
import IndustriesSection from '@/components/sections/IndustriesSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import CaseStudySection from '@/components/sections/CaseStudySection';
import ProcessSection from '@/components/sections/ProcessSection';
import SocialProofSection from '@/components/sections/SocialProofSection';
import ContactSection from '@/components/sections/ContactSection';

export const metadata: Metadata = {
  title: 'Home',
};

export default function HomePage() {
  return (
    <>
      {/* ── Phase 1: Hero Experience ──────────────────────────────────── */}
      <HeroSection />

      {/* ── Phase 2: Agency Identity & Core Value ───────────────────── */}
      <AgencyIntroSection />
      <ServicesSection />
      <MetricsSection />
      <IndustriesSection />

      {/* ── Phase 3: Portfolio, Case Studies & Social Proof ──────────── */}
      <PortfolioSection />
      <CaseStudySection />
      <ProcessSection />
      <SocialProofSection />

      {/* ── Phase 4: High-Converting Contact System ─────────────────── */}
      <ContactSection />
    </>
  );
}
