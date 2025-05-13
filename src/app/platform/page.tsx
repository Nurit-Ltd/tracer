import DataPrivacyNotice from "@/components/screens/home/data-privacy-notice";
import Faq from "@/components/screens/home/faq";
import InfrastructureReview from "@/components/screens/home/infrastructure-review";
import PersonalizedDemoHome from "@/components/screens/home/personalized-demo-home";
import UnifiedPlatformOverview from "@/components/screens/home/unified-platform-overview";
import HeroPlatform from "@/components/screens/platform/hero-platform";
import IndustryInsightsMonitor from "@/components/screens/platform/industry-insights-monitor";
import InfrastructureJourney from "@/components/screens/platform/infrastructure-journey";
import OurImplementation from "@/components/screens/platform/our-implementation";
import PersonalizedDemo from "@/components/screens/platform/personalized-demo";
import PipelineAnalytics from "@/components/screens/platform/pipeline-analytics";
import PlatformInsightsForAll from "@/components/screens/platform/platform-insights-for-all";
import ScienceAiDawn from "@/components/screens/platform/science-ai-dawn";

const PlatformPage = () => {
  return (
    <>
      <HeroPlatform />
      <ScienceAiDawn />
      <PlatformInsightsForAll />
      <PipelineAnalytics />
      <InfrastructureJourney />
      <OurImplementation />
      <IndustryInsightsMonitor />
      <PersonalizedDemo />

      <UnifiedPlatformOverview />
      <InfrastructureReview />
      <Faq />
      <DataPrivacyNotice />
      <PersonalizedDemoHome />
    </>
  );
};

export default PlatformPage;
