import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="min-h-[808px] bg-foreground text-background">
      <div className="container_fluid">
        <div className="absolute left-0 top-12 md:left-auto md:top-auto md:right-auto md:bottom-auto">
          <Image
            src="/images/home/hero.png"
            alt="hero"
            className="h-full w-full scale-[3] md:scale-100"
            width={1416}
            height={808}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
