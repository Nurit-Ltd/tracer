import HeroPlatform from "@/components/screens/platform/hero-platform";
import IndustryInsightsMonitor from "@/components/screens/platform/industry-insights-monitor";
import InfrastructureJourney from "@/components/screens/platform/infrastructure-journey";
import OurImplementation from "@/components/screens/platform/our-implementation";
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
    </>
  );
};

export default PlatformPage;
