import InsightsCard from "./insights-card";

const PlatformInsightsForAll = () => {
  return (
    <section className="bg-[#202020]">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden">
        <div className="relative z-30 max-w-[685px] space-y-8 pt-[120px] pr-4 pl-4 md:space-y-10 lg:pl-6 xl:pt-[56px]">
          <div className="space-y-4 md:space-y-2">
            <h4 className="font-britti-sans text-background max-w-[685px] text-[32px] leading-[30px] font-normal tracking-[-2%] md:text-[40px] md:leading-[38px]">
              One platform from monitoring to insights, for scientists to
              executives
            </h4>
            <p className="font-britti-sans text-background max-w-[550px] text-sm leading-[17px] font-normal md:text-base">
              The Tracer Platform empowers teams across Data Science,
              Engineering, DevOps, and Machine Learning to monitor and optimize
              everything they build and run in the cloud.
            </p>
          </div>
          <button className="font-britti-sans text-foreground flex h-[49px] items-center justify-center bg-[#E8E8E8] px-8 py-3 text-base font-normal">
            Talk to an Expert
          </button>
        </div>
        <InsightsCard />

        <div className="absolute top-[-60px] right-[-100px] sm:top-[-120px] sm:right-[-130px] md:right-[-300px] lg:right-[-250px] xl:right-0">
          <img src="/images/platform/insights-bg.svg" alt="insight" />
        </div>
      </div>
    </section>
  );
};

export default PlatformInsightsForAll;
