import { insightsData } from "@/data/insightItem";

const InsightsCard = () => {
  return (
    <div className="relative z-30 mt-4 grid grid-cols-1 md:mt-12 md:grid-cols-3">
      {insightsData.map((item) => (
        <div
          key={item.id}
          className={`bg-background border-0 ${item.mt ?? ""}`}
        >
          <div className="h-auto space-y-3 overflow-hidden border border-[#E8E8E8] p-4 md:p-3">
            <div className="bg-foreground h-[211px] w-full lg:h-[287px]"></div>
            <div className="space-y-12 lg:space-y-20">
              <div className="flex items-center justify-between">
                <span className="font-chakra-petch text-sm font-normal tracking-[-1%]">
                  {item.range}
                </span>
                <span className="font-chakra-petch text-sm font-normal tracking-[-1%] uppercase">
                  {item.title}
                </span>
              </div>
              <div className="space-y-2">
                <h5 className="font-britti-sans text-foreground text-[24px] leading-[22px] font-normal tracking-[-1%] lg:text-[32px] lg:leading-[30px]">
                  {item.heading}
                </h5>
                <p className="font-britti-sans text-sm leading-[17px] font-normal text-[#202020] lg:text-base">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InsightsCard;
