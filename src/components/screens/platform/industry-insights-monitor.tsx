import { industryData } from "@/data/platIndustryData";
import Image from "next/image";

const IndustryInsightsMonitor = () => {
  return (
    <section className="border-b border-[#E8E8E8]">
      <div className="container_fluid">
        <div className="h-auto w-full bg-[url('/images/platform/line-bg-two.svg')] bg-cover bg-center bg-no-repeat xl:h-[790px]">
          <div className="space-y-6 pb-10 pt-10 md:space-y-[18px] md:pb-12 md:pt-12 xl:pb-0">
            <div>
              <h5 className="text-start font-britti-sans text-xl font-normal leading-[20px] tracking-[-1%] text-foreground md:text-right md:text-[32px] md:leading-[30px]">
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
                  <h4 className="font-britti-sans text-[24px] font-normal leading-[22px] tracking-[-2%] text-foreground md:text-lg xl:text-[40px] xl:leading-[38px]">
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
