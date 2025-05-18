"use client";
import FooterSection from "@/components/layouts/footer";
import NavbarSection from "@/components/layouts/navbar";
import AboutTracer from "@/components/screens/home/aboutTracer";
import CoreChallengeSection from "@/components/screens/home/core-challenges";
import DataPrivacyNotice from "@/components/screens/home/data-privacy-notice";
import DigitalDiscoverySection from "@/components/screens/home/digitalDiscoverySection";
import Faq from "@/components/screens/home/faq";
import HeroSection from "@/components/screens/home/hero";
import HowTracerWorks from "@/components/screens/home/howTracerWorks";
import InfrastructureReview from "@/components/screens/home/infrastructure-review";
import ModernMonitoringPlatform from "@/components/screens/home/modernMonitoringPlatform";
import PersonalizedDemoHome from "@/components/screens/home/personalized-demo-home";
import UnifiedPlatformOverview from "@/components/screens/home/unified-platform-overview";
import WhyMonitoringSection from "@/components/screens/home/whyMonitoringSection";
import PreLoaderProgress from "@/components/shared/pre-loader";
import { useEffect, useState } from "react";
// import PreLoaderProgress from "@/components/shared/pre-loader";

const HomePage = () => {
  const [isLoaded, setIsLoaded] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoaded(false);
    }, 3000);
  });

  return (
    <>
      <PreLoaderProgress />
      {!isLoaded && (
        <>
          <NavbarSection />
          <HeroSection />
          <DigitalDiscoverySection />
          <CoreChallengeSection />
          <WhyMonitoringSection />
          <ModernMonitoringPlatform />
          <AboutTracer />
          <HowTracerWorks />
          <UnifiedPlatformOverview />
          <InfrastructureReview />
          <Faq />
          <DataPrivacyNotice />
          <PersonalizedDemoHome />
          <FooterSection />
        </>
      )}
    </>
  );
};

export default HomePage;
