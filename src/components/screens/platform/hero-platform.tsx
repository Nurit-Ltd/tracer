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
        <div className="relative md:hidden">
          <Image
            src={"/images/platform/hero-sm.png"}
            alt="plat-hero"
            height={461}
            width={855}
          />
          <div className="absolute bottom-0 right-0 h-[105px] w-[28%] bg-[#FCFCFC] sm:w-[35%] [@media(min-width:375px)]:h-[130px]"></div>
        </div>
      </div>
      <div className="relative mt-[-60px] flex flex-col gap-8 border-b border-[#E8E8E8] bg-[#FCFCFC] pb-[70px] md:mt-0 md:flex-row xl:gap-5">
        <div className="hidden md:block">
          <Image
            src={"/images/platform/hero-two-bg.png"}
            alt="plat-hero-two"
            height={187}
            width={553}
          />
        </div>

        <div className="mx-auto max-w-[1440px] xl:pr-2 [@media(min-width:1380px)]:pr-20">
          <div className="h-fit pl-4 pr-4 pt-8 sm:pt-[70px] md:pl-0 md:pr-4 xl:pr-2">
            <div className="max-w-[890px] space-y-4 lg:space-y-6">
              <p className="font-chakra-petch text-sm font-normal uppercase tracking-[-1%] text-foreground md:text-base">
                _TRACER PLATFORM
              </p>
              <h2 className="font-britti-sans text-[48px] leading-[48px] tracking-[-6%] text-[#202020] xl:text-[104px] xl:leading-[88px]">
                Actionable insights, optimized workloads
              </h2>
              <p className="max-w-[608px] font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base">
                Born for the cloud, Tracer Platform gives you deep insights into
                your AI and computational workloads. From team productivity to
                cost and performance management. Tracer makes large, expensive
                analyses a swift, dynamic experimentation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroPlatform;
