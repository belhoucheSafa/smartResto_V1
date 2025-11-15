import React from "react";
import HeroSection from "../components/landing/HeroSection";
import VisionSection from "../components/landing/VisionSection";
import DualExperience from "../components/landing/DualExperience";
import FeaturesGrid from "../components/landing/FeaturesGrid";
import PlatformSimulation from "../components/landing/PlatformSimulation";
import PricingSection from "../components/landing/PricingSection";
import TestimonialsSection from "../components/landing/TestimonialsSection";
import CTASection from "../components/landing/CTASection";
import Footer from "../components/landing/Footer";
import WhatsAppButton from "../components/landing/WhatsAppButton";

export default function Landing() {
  return (
    <>
      <HeroSection />
      <VisionSection />
      <DualExperience />
      <FeaturesGrid />
      <PlatformSimulation />
      <PricingSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </>
  );
}