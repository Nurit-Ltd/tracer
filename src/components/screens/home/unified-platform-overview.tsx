import PrimaryButton from "@/components/ui/primary-button";

const UnifiedPlatformOverview = () => {
  return (
    <section>
      <div className="mx-auto max-w-[1440px]">
        <div className="pt-16">
          <div>
            {/* heading part */}
            <div className="space-y-12">
              <div className="space-y-6">
                <span
                  className="font-chakra-petch text-sm font-normal uppercase leading-[19px] text-foreground md:text-base"
                  style={{ letterSpacing: "-0.01em" }}
                >
                  _A Unified Platform
                </span>
                <div className="space-y-4">
                  <h3
                    className="max-w-[658px] font-britti-sans text-[56px] font-normal leading-[48px] text-foreground"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    Observability for AI-driven Scientific Discovery
                  </h3>
                  <h6
                    className="max-w-[500px] font-britti-sans text-xl font-normal leading-[22px] text-foreground"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    The nfrastructure that unifies science and engineering teams
                     to power the next generation of AI driven breakthroughs
                  </h6>
                </div>
              </div>
              <PrimaryButton title="Talk to an Expert" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnifiedPlatformOverview;
