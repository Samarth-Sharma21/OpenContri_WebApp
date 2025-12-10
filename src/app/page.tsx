'use client';

import React, { useState } from 'react';
import { Footer } from '@/components/layout/footer';
import { LoadingScreen } from '@/components/ui/loading-screen';
import { HeroSection } from '@/components/landing/hero-section';
import { MetricsSection } from '@/components/landing/metrics-section';
import { FeaturesSection } from '@/components/landing/features-section';
import { TrendingCarousel } from '@/components/landing/trending-carousel';
import { OpenTasksPreview } from '@/components/landing/open-tasks-preview';
import { TestimonialsSection } from '@/components/landing/testimonials-section';
import { FinalCTASection } from '@/components/landing/final-cta-section';

export default function LandingPage() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Loading Screen */}
      <LoadingScreen
        minimumDuration={2200}
        onLoadingComplete={() => setIsLoading(false)}
      />

      {/* Main Content */}
      <main
        className={`relative transition-opacity duration-500 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}>
        {/* Hero Section */}
        <HeroSection />

        {/* Metrics Section */}
        <MetricsSection />

        {/* Features Section */}
        <FeaturesSection />

        {/* Trending Repos Carousel */}
        <TrendingCarousel />

        {/* Open Tasks Preview */}
        <OpenTasksPreview />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* Final CTA Section */}
        <FinalCTASection />

        {/* Footer */}
        <Footer />
      </main>
    </>
  );
}
