import { industryData } from "@/data/platIndustryData";
import Image from "next/image";

const IndustryInsightsMonitor = () => {
  return (
    <section>
      <div className="container_fluid">
        <div className="h-auto w-full bg-[url('/images/platform/line-bg-two.svg')] bg-cover bg-no-repeat xl:h-[790px]">
          <div className="space-y-6 pt-10 pb-10 md:space-y-[18px] md:pt-12 md:pb-12 xl:pb-0">
            <div>
              <h5 className="font-britti-sans text-foreground text-start text-xl leading-[20px] font-normal tracking-[-1%] md:text-right md:text-[32px] md:leading-[30px]">
                Monitoring insights for the worldʼs most complex industries
              </h5>
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-4 md:flex-row md:gap-2">
              {industryData.map((item) => (
                <div
                  key={item.id}
                  className={`w-full ${item.mdWidth} space-y-2`}
                >
                  <div
                    className={`h-[136px] w-full overflow-hidden sm:h-[220px] ${item.mdHeight}`}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={288}
                      height={136}
                      className="w-full object-contain"
                      priority
                    />
                  </div>
                  <h4 className="text-foreground font-britti-sans text-[24px] leading-[22px] font-normal tracking-[-2%] md:text-lg xl:text-[40px] xl:leading-[38px]">
                    {item.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryInsightsMonitor;
