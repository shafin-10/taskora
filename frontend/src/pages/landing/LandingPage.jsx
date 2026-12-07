import { IntroOverlay } from "@/pages/landing/components/IntroOverlay";
import { HeroSection } from "@/pages/landing/components/HeroSection";
import { FeaturesSection } from "@/pages/landing/components/FeaturesSection";
import { HowItWorksSection } from "@/pages/landing/components/HowItWorksSection";
import { RolesSection } from "@/pages/landing/components/RolesSection";
import { FinalCtaSection } from "@/pages/landing/components/FinalCtaSection";

export function LandingPage() {
  return (
    <>
      <IntroOverlay />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <RolesSection />
      <FinalCtaSection />
    </>
  );
}
