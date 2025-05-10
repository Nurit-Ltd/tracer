import InsightsCard from "./insights-card";

const PlatformInsightsForAll = () => {
  return (
    <section>
      <div className="relative mx-auto max-w-[1440px] overflow-hidden bg-[#202020]">
        <div className="max-w-[685px] space-y-10 pt-[56px] pl-6">
          <div className="space-y-2">
            <h4 className="font-britti-sans text-background text-[40px] leading-[38px] font-normal tracking-[-2%]">
              One platform from monitoring to insights, for scientists to
              executives
            </h4>
            <p className="font-britti-sans text-background max-w-[550px] text-base leading-[17px] font-normal">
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

        <div className="absolute top-0 right-0 md:right-[-250px] xl:right-0">
          <img src="/images/platform/insights-bg.svg" alt="insight" />
        </div>
      </div>
    </section>
  );
};

export default PlatformInsightsForAll;
