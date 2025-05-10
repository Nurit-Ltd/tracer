import HeroPlatform from "@/components/screens/platform/hero-platform";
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
    </>
  );
};

export default PlatformPage;
