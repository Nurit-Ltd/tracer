import DatastaysSection from "@/components/screens/technology/datastays";
import HeroTechnology from "@/components/screens/technology/herotechnology";
import LayerSection from "@/components/screens/technology/layer";

import PersonaldemoSection from "@/components/screens/technology/personaldemo";

const TechnologyPage = () => {
  return (
    <>
      <HeroTechnology />
      <LayerSection />
      <DatastaysSection />
      <PersonaldemoSection />
    </>
  );
};

export default TechnologyPage;
