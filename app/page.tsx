import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, Shield, Zap } from "lucide-react";
import { HeroSection } from "@/components/sections/hero-section-2";
import { FeatureCard } from "@/components/grid-feature-cards";
import Features from "@/components/sections/features";
import { About } from "@/components/sections/about";
import { FeaturesSectionWithBentoGrid } from "@/components/sections/feature-section-with-bento-grid";
import StatsSection from "@/components/sections/stats-section";
import FAQs from "@/components/faq";
import { Footer } from "@/components/ui/footer-section";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturesSectionWithBentoGrid />
      <About />
      <Features />
      <FAQs />
      <Footer/>
    </>
  );
}
