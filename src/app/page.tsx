import React from 'react';
import AnnouncementBar from '@/components/sections/announcement-bar';
import Navigation from '@/components/sections/navigation';
import HeroSection from '@/components/sections/hero';
import KiboHero from '@/components/kibo-ui/hero';
import TrustedBy from '@/components/sections/trusted-by';
import TaglineSection from '@/components/sections/tagline';
import ApiShowcase from '@/components/sections/api-showcase';
import BenchmarksSection from '@/components/sections/benchmarks';
import IndustryCarousel from '@/components/sections/industry-carousel';
import FiltersSection from '@/components/sections/filters';
import EnterpriseSection from '@/components/sections/enterprise';
import Testimonials from '@/components/sections/testimonials';
import CtaFinalSection from '@/components/sections/cta-final';
import Footer from '@/components/sections/footer';
import KiboFooter from '@/components/kibo-ui/footer';
import { HomeRedirect } from '@/components/auth/HomeRedirect';

export default function HomePage() {
  return (
    <HomeRedirect>
      <div className="min-h-screen w-full bg-white">
        <AnnouncementBar />
        <Navigation />
        <main className="w-full">
          {/* Kibo hero (modern) - fallback to existing HeroSection if you prefer */}
          <KiboHero title="Build with Exa" subtitle="Modern UI powered by Kibo-style components" />
          {/* <HeroSection /> */}
          <TrustedBy />
          <TaglineSection />
          <ApiShowcase />
          <BenchmarksSection />
          <IndustryCarousel />
          <FiltersSection />
          <EnterpriseSection />
          <Testimonials />
          <CtaFinalSection />
        </main>
  {/* Use Kibo footer for a modern look */}
  <KiboFooter />
  {/* <Footer /> */}
      </div>
    </HomeRedirect>
  );
}