import PrimaryButton from "@/components/ui/primary-button";
import InfrastructureChart from "./infrastructure-chart";

const InfrastructureJourney = () => {
  return (
    <section className="bg-foreground">
      <div className="container_fluid">
        <div className="py-4">
          <div className="border border-[#404040]">
            <div className="flex flex-col items-start justify-between gap-8 px-4 py-6 md:px-6 lg:flex-row lg:gap-0">
              <div className="space-y-4">
                <h3 className="max-w-[680px] font-britti-sans text-[32px] font-normal leading-[30px] tracking-[-2%] text-background lg:text-[56px] lg:leading-[48px]">
                  Your partner in every step  of your infrastructure journey
                </h3>
                <p className="max-w-[552px] font-britti-sans text-sm font-normal leading-[17px] text-background md:text-base">
                  From your first steps building new computational pipelines to
                  optimizing existing AI models in the cloud, Tracer is your
                  partner for your shift to digital and AI.
                </p>
              </div>
              <PrimaryButton title="See our Technology" />
            </div>
            <div>
              <InfrastructureChart />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfrastructureJourney;
