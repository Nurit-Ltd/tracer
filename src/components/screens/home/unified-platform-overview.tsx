import PrimaryButton from "@/components/ui/primary-button";
import Image from "next/image";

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

            <div className="mt-14 grid gap-[120px] md:grid-cols-3">
              <div className="mt-[140px] h-fit bg-orange-300 p-10"></div>
              <div className="h-fit bg-orange-300 p-10"></div>
              <div className="mt-[80px] h-fit bg-orange-300 p-10"></div>
            </div>

            <div>
              <div className="relative hidden w-full md:block md:h-[320px] xl:h-[580px]">
                <Image
                  src="/images/unified-bg-bottom.png"
                  alt="unified-bg-bottom"
                  fill
                  className="xl:object-cover"
                  priority
                />
              </div>
              <div className="relative h-[280px] w-full md:hidden [@media(min-width:375px)]:h-[300px]">
                <Image
                  src="/images/unified-bg-bottom-sm.png"
                  alt="unified-bg-bottom"
                  fill
                  className=""
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnifiedPlatformOverview;
