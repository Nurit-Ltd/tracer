import HeroTechnology from "@/components/screens/technology/herotechnology";
import NavbarTechnology from "@/components/screens/technology/navbar";
import LayerSection from "@/components/screens/technology/layer";
import DatastaysSection from "@/components/screens/technology/datastays";
import PersonaldemoSection from "@/components/screens/technology/personaldemo";
import FooterTechnology from "@/components/screens/technology/footer";

const TechnologyPage = () => {
  return (
    <>
    <NavbarTechnology/>
    <HeroTechnology/>
    <LayerSection/>
    <DatastaysSection/>
    <PersonaldemoSection/>
    <FooterTechnology/>

    </>
  );
};

export default TechnologyPage;
