const InsightsCard = () => {
  return (
    <div className="relative z-30 mt-4 grid grid-cols-1 md:mt-12 md:grid-cols-3">
      <div className="bg-background">
        <div className="space-y-3 border border-[#E8E8E8] p-3">
          <div className="bg-foreground h-[287px] w-full"></div>
          <div className="space-y-20">
            <div className="flex items-center justify-between">
              <span className="font-chakra-petch text-sm font-normal tracking-[-1%]">
                01–03
              </span>
              <span className="font-chakra-petch text-sm font-normal tracking-[-1%] uppercase">
                TRACER PERFORMANCE
              </span>
            </div>
            <div className="space-y-2">
              <h5 className="font-britti-sans text-foreground text-[32px] leading-[30px] font-normal tracking-[-1%]">
                Predict and optimize compute requirements
              </h5>
              <p className="font-britti-sans text-foreground text-base leading-[17px] font-normal">
                Forecast the exact running time and compute needs of your
                pipelines. Further optimize your underutilized instances and
                increase the usage of AI models in a cost-efficient manner
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-background md:mt-[300px]">
        <div className="space-y-3 border border-[#E8E8E8] p-3">
          <div className="bg-foreground h-[287px] w-full"></div>
          <div className="space-y-20">
            <div className="flex items-center justify-between">
              <span className="font-chakra-petch text-sm font-normal tracking-[-1%]">
                01–03
              </span>
              <span className="font-chakra-petch text-sm font-normal tracking-[-1%] uppercase">
                TRACER PERFORMANCE
              </span>
            </div>
            <div className="space-y-2">
              <h5 className="font-britti-sans text-foreground text-[32px] leading-[30px] font-normal tracking-[-1%]">
                Predict and optimize compute requirements
              </h5>
              <p className="font-britti-sans text-foreground text-base leading-[17px] font-normal">
                Forecast the exact running time and compute needs of your
                pipelines. Further optimize your underutilized instances and
                increase the usage of AI models in a cost-efficient manner
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-background md:mt-[600px]">
        <div className="space-y-3 border border-[#E8E8E8] p-3">
          <div className="bg-foreground h-[287px] w-full"></div>
          <div className="space-y-20">
            <div className="flex items-center justify-between">
              <span className="font-chakra-petch text-sm font-normal tracking-[-1%]">
                01–03
              </span>
              <span className="font-chakra-petch text-sm font-normal tracking-[-1%] uppercase">
                TRACER PERFORMANCE
              </span>
            </div>
            <div className="space-y-2">
              <h5 className="font-britti-sans text-foreground text-[32px] leading-[30px] font-normal tracking-[-1%]">
                Predict and optimize compute requirements
              </h5>
              <p className="font-britti-sans text-foreground text-base leading-[17px] font-normal">
                Forecast the exact running time and compute needs of your
                pipelines. Further optimize your underutilized instances and
                increase the usage of AI models in a cost-efficient manner
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsCard;
