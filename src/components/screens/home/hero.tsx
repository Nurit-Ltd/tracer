import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="h-[808px] bg-foreground text-background">
      <div className="container_fluid relative h-full">
        <div className="">
          <h1 className="absolute left-4 top-1/2 z-10 font-chakra-petch text-[clamp(3.5rem,10vw,8.5rem)] -tracking-[9px] md:-translate-y-1/2">
            Accelerating
          </h1>
          <h2 className="absolute bottom-0 right-4 z-10 text-right font-chakra-petch text-[clamp(3.5rem,10vw,8.5rem)] leading-[104px] -tracking-[10px] md:-translate-y-1/2">
            the New Dawn <br /> of AI in Science
          </h2>
          <div className="absolute bottom-40 left-4 z-10 font-chakra-petch text-base">
            <p className="max-w-[453px]">
              Tracer combines cutting-edge technological advances with the deep
              understanding of scientific industries to give insights into
              enterprises’ digital and AI acceleration.
            </p>
          </div>
        </div>

        <div className="absolute left-0 top-12 w-full md:bottom-auto md:left-auto md:right-auto md:top-auto">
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
