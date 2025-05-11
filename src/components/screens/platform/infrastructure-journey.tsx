import PrimaryButton from "@/components/ui/primary-button";

const InfrastructureJourney = () => {
  return (
    <section className="bg-foreground">
      <div className="container_fluid">
        <div className="py-4">
          <div className="border border-[#404040]">
            <div className="flex flex-col items-start justify-between gap-8 p-6 lg:flex-row lg:gap-0">
              <div className="space-y-4">
                <h3 className="font-britti-sans text-background max-w-[680px] text-[32px] leading-[30px] font-normal tracking-[-2%] lg:text-[56px] lg:leading-[48px]">
                  Your partner in every step  of your infrastructure journey
                </h3>
                <p className="font-britti-sans text-background max-w-[552px] text-sm leading-[17px] font-normal md:text-base">
                  From your first steps building new computational pipelines to
                  optimizing existing AI models in the cloud, Tracer is your
                  partner for your shift to digital and AI.
                </p>
              </div>
              <PrimaryButton title="See our Technology" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfrastructureJourney;
