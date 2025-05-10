import { pipelineAnalyticsData } from "@/data/pipelineAnalyticsData";
import Image from "next/image";

const PipelineAnalytics = () => {
  return (
    <section className="border-t border-[#E8E8E8]">
      <div className="container_fluid">
        <div className="pt-[127px]">
          <h2 className="text-foreground font-britti-sans text-[40px] leading-[32px] font-normal tracking-[-4%] lg:text-[96px] lg:leading-[80px]">
            Gain full visibility into pipeline performance, cost, usage and
            <br className="hidden md:block" />
            turn insights into better decisions.
          </h2>

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {pipelineAnalyticsData.map((item, index) =>
              item ? (
                <div
                  key={index}
                  className="flex flex-col justify-between space-y-12 border border-[#E8E8E8] bg-[#FCFCFC] p-4"
                >
                  <Image
                    src={item.icon}
                    alt={item.alt}
                    width={40}
                    height={40}
                    className="object-contain md:h-[56px] md:w-[56px]"
                    priority
                  />
                  <div className="space-y-2">
                    <h5 className="font-britti-sans text-foreground text-[32px] leading-[30px] font-normal tracking-[-1%]">
                      {item.title}
                    </h5>
                    <p className="font-britti-sans text-foreground text-sm leading-[17px] font-normal md:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              ) : (
                <div key={index} className="hidden lg:block" />
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PipelineAnalytics;
