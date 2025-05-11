import Image from "next/image";

const HeroPlatform = () => {
  return (
    <section>
      <div className="bg-[#202020]">
        <div className="hidden md:block">
          <Image
            src={"/images/platform/plat-hero-bg.png"}
            alt="plat-hero"
            height={280}
            width={1400}
          />
        </div>
        <div className="md:hidden">
          <Image
            src={"/images/platform/hero-sm.png"}
            alt="plat-hero"
            height={461}
            width={855}
          />
        </div>
      </div>
      <div className="relative flex flex-col gap-8 border-b border-[#E8E8E8] bg-[#FCFCFC] pb-[70px] md:mt-0 md:flex-row xl:gap-[40px] [@media(min-width:1400px)]:gap-[60px]">
        <div className="hidden md:block">
          <Image
            src={"/images/platform/hero-two-bg.png"}
            alt="plat-hero-two"
            height={187}
            width={553}
          />
        </div>

        <div className="h-fit pt-[70px] pr-4 pl-4 md:pr-4 md:pl-0 xl:pr-2">
          <div className="max-w-[890px] space-y-4 lg:space-y-6">
            <p className="text-foreground font-chakra-petch text-sm font-normal tracking-[-1%] uppercase md:text-base">
              _TRACER PLATFORM
            </p>
            <h2 className="font-britti-sans text-[48px] leading-[48px] tracking-[-6%] text-[#202020] xl:text-[104px] xl:leading-[88px]">
              Actionable insights, optimized workloads
            </h2>
            <p className="font-britti-sans text-foreground max-w-[608px] text-sm leading-[17px] font-normal md:text-base">
              Born for the cloud, Tracer Platform gives you deep insights into
              your AI and computational workloads. From team productivity to
              cost and performance management. Tracer makes large, expensive
              analyses a swift, dynamic experimentation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroPlatform;
