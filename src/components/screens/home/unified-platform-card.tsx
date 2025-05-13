const UnifiedPlatformCard = () => {
  return (
    <div className="mt-14 grid gap-[120px] px-4 md:grid-cols-3">
      <div className="relative mt-[140px] space-y-6 border-l border-[#E8E8E8] pl-4 xl:max-w-[330px]">
        <span
          className="font-chakra-petch text-sm font-normal uppercase leading-[19px] text-foreground md:text-base"
          style={{ letterSpacing: "-0.01em" }}
        >
          _Tracer Intelligence
        </span>
        <div className="space-y-2">
          <p
            className="font-britti-sans text-2xl font-normal leading-[24px] text-foreground"
            style={{ letterSpacing: "-0.01em" }}
          >
            Total Visibility into Computational Infrastructure
          </p>
          <p className="font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base">
            Gain real-time, granular insights into every workload and process,
            independent of coding language, cloud structure or location
          </p>
        </div>
      </div>
      <div className="relative h-fit space-y-6 border-l border-[#E8E8E8] pl-4">
        <span
          className="font-chakra-petch text-sm font-normal uppercase leading-[19px] text-foreground md:text-base"
          style={{ letterSpacing: "-0.01em" }}
        >
          _Tracer Performance
        </span>
        <div className="space-y-2">
          <p
            className="font-britti-sans text-2xl font-normal leading-[24px] text-foreground"
            style={{ letterSpacing: "-0.01em" }}
          >
            Predict and optimize  compute requirements
          </p>
          <p className="font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base">
            Forecast the exact running time and compute needs  of pipelines.
            Further optimize your underutilized instances and increase the usage
            of AI models  in a cost-efficient manner
          </p>
        </div>
      </div>
      <div className="relative mt-[80px] h-fit space-y-6 border-l border-[#E8E8E8] pl-4">
        <span
          className="font-chakra-petch text-sm font-normal uppercase leading-[19px] text-foreground md:text-base"
          style={{ letterSpacing: "-0.01em" }}
        >
          _Tracer Debug
        </span>
        <div className="space-y-2">
          <p
            className="font-britti-sans text-2xl font-normal leading-[24px] text-foreground"
            style={{ letterSpacing: "-0.01em" }}
          >
            Fix issues Instantly
          </p>
          <p className="font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base">
            Gain deep insights into the root causes of bugs across all analyses,
            recognise the error type, and solve instantly
          </p>
        </div>
      </div>
    </div>
  );
};

export default UnifiedPlatformCard;
