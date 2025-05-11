import Image from "next/image";

const IndustryInsightsMonitor = () => {
  return (
    <section>
      <div className="container_fluid">
        <div className="h-[790px] w-full bg-[url('/images/platform/line-bg-two.svg')] bg-cover bg-no-repeat">
          <div className="space-y-[18px] pt-12">
            <div>
              <h5 className="font-britti-sans text-foreground text-right text-[32px] leading-[30px] font-normal tracking-[-1%]">
                Monitoring insights for the worldʼs most complex industries
              </h5>
            </div>
            <div className="flex gap-2">
              <div className="h-fit w-full space-y-2 md:w-[16.47%]">
                <Image
                  src="/images/platform/automotive.webp"
                  alt="automotive-img"
                  width={288}
                  height={166}
                  className="object-contain md:h-[382px] md:w-full"
                  priority
                />
                <h4 className="text-foreground font-britti-sans text-[40px] leading-[38px] font-normal tracking-[-2%]">
                  Automotive
                </h4>
              </div>
              <div className="w-full space-y-2 md:w-[19.07%]">
                <Image
                  src="/images/platform/computational.webp"
                  alt="automotive-img"
                  width={288}
                  height={136}
                  className="object-contain md:h-[172px] md:w-full"
                  priority
                />
                <h4 className="text-foreground font-britti-sans text-[40px] leading-[38px] font-normal tracking-[-2%]">
                  Computational Fluid Dynamic
                </h4>
              </div>
              <div className="w-full space-y-2 md:w-[27.82%]">
                <Image
                  src="/images/platform/pharm.webp"
                  alt="automotive-img"
                  width={288}
                  height={136}
                  className="object-contain md:h-[550px] md:w-full"
                  priority
                />
                <h4 className="text-foreground font-britti-sans text-[40px] leading-[38px] font-normal tracking-[-2%]">
                  Pharma & Biotech
                </h4>
              </div>
              <div className="w-full space-y-2 md:w-[36.63%]">
                <Image
                  src="/images/platform/aerospace.webp"
                  alt="aerospace-img"
                  width={288}
                  height={136}
                  className="object-contain md:h-[332px] md:w-full"
                  priority
                />
                <h4 className="text-foreground font-britti-sans text-[40px] leading-[38px] font-normal tracking-[-2%]">
                  Pharma & Biotech
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryInsightsMonitor;
