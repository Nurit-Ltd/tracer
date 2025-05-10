import Image from "next/image";

const HeroPlatform = () => {
  return (
    <section>
      <div className="bg-[#202020]">
        <Image
          src={"/images/platform/plat-hero-bg.png"}
          alt="plat-hero"
          height={280}
          width={1400}
        />
      </div>
      <div className="flex gap-[60px] bg-[#FCFCFC] pb-[70px]">
        <div>
          <Image
            src={"/images/platform/hero-two-bg.png"}
            alt="plat-hero-two"
            height={187}
            width={553}
          />
        </div>
        <div className="h-fit pt-[70px]">
          <div className="max-w-[890px] space-y-6">
            <p className="text-foreground font-chakra-petch font-normal tracking-[-1%] uppercase">
              _TRACER PLATFORM
            </p>
            <h2 className="font-britti-sans text-[104px] leading-[88px] tracking-[-6%] text-[#202020]">
              Actionable insights, optimized workloads
            </h2>
            <p className="font-britti-sans text-foreground max-w-[608px] leading-[17px] font-normal">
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
