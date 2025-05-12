import { pipelineAnalyticsData } from "@/data/pipelineAnalyticsData";
import Image from "next/image";

const PipelineAnalyticsCard = () => {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 md:gap-y-10 lg:grid-cols-3">
      {pipelineAnalyticsData.map((item, index) =>
        item ? (
          <div
            key={index}
            className="flex flex-col justify-between space-y-8 border border-[#E8E8E8] bg-[#FCFCFC] p-4 md:space-y-12"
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
              <h5 className="font-britti-sans text-[24px] font-normal leading-[22px] tracking-[-1%] text-foreground md:text-[32px] md:leading-[30px]">
                {item.title}
              </h5>
              <p className="font-britti-sans text-sm font-normal leading-4 text-foreground md:text-base md:leading-[17px]">
                {item.description}
              </p>
            </div>
          </div>
        ) : (
          <div key={index} className="hidden lg:block" />
        ),
      )}
    </div>
  );
};

export default PipelineAnalyticsCard;
