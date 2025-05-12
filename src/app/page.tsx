import FooterSection from "@/components/layouts/footer";
import NavbarSection from "@/components/screens/technology/navbar";
import HeroSection from "@/components/screens/technology/herotechnology";
import LayerSection from "@/components/screens/technology/layer"
import DataStaysSection from "@/components/screens/technology/datastays";
import PersonalDemoSection from "@/components/screens/technology/personaldemo";
import FooterTechnology from "@/components/screens/technology/footer";

const HomePage = () => {
  return (
    <>
      <NavbarSection />
      <HeroSection />
      <LayerSection/>
      <DataStaysSection/>
      <PersonalDemoSection/>
      <FooterTechnology/>
      
      
      
      
    </>
  );
};

export default HomePage;
