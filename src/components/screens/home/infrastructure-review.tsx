import PrimaryButton from "@/components/ui/primary-button";
import Image from "next/image";

const InfrastructureReview = () => {
  return (
    <section className="mt-10">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-2 border-t border-[#E8E8E8]">
          <div className="p-4">
            <h4 className="font-britti-sans text-[40px] font-normal leading-[38px] tracking-[-2%] text-foreground">
              Infrastructure & Failure Prevention Services: Review the
              efficiency  of your current setup and discover any actionable
              bottlenecks
            </h4>
          </div>
          <div className="border-l border-[#E8E8E8]">
            {/* heading */}
            <div className="grid grid-cols-3 items-center justify-between border-b border-[#E8E8E8] px-4 py-[11px]">
              <div className="col-span-2">
                <span className="font-chakra-petch text-sm font-normal uppercase leading-[19px] tracking-[-1%]">
                  001
                </span>
              </div>
              <div className="col-span-1 flex items-center justify-between">
                <span className="font-chakra-petch text-sm font-normal uppercase leading-[19px] tracking-[-1%]">
                  tracer
                </span>
                <span className="font-chakra-petch text-sm font-normal uppercase leading-[19px] tracking-[-1%]">
                  services
                </span>
              </div>
            </div>
            {/* body */}
            <div className="p-4">
              <div className="relative h-[124px] w-full lg:h-[307px]">
                <Image
                  src="/images/infare-ass.png"
                  alt="infare-ass"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex items-start justify-between py-4">
                <div className="space-y-2">
                  <h4 className="max-w-[490px] font-britti-sans text-[40px] font-normal leading-[38px] tracking-[-2%] text-foreground">
                    Computational Infrastructure Assessment
                  </h4>
                  <p className="max-w-[490px] font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base">
                    Gain full-stack visibility into the efficiency of your AI
                    and computational biology workflows focusing on usage,
                    computational bottlenecks, costs, and speed. Assess which
                    workloads do not run at peak efficiency
                  </p>
                </div>
                <PrimaryButton title="Get a Demo" />
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 border-t border-[#E8E8E8]">
          <div className="p-4"></div>
          <div className="border-l border-[#E8E8E8]">
            {/* heading */}
            <div className="grid grid-cols-3 items-center justify-between border-b border-[#E8E8E8] px-4 py-[11px]">
              <div className="col-span-2">
                <span className="font-chakra-petch text-sm font-normal uppercase leading-[19px] tracking-[-1%]">
                  002
                </span>
              </div>
              <div className="col-span-1 flex items-center justify-between">
                <span className="font-chakra-petch text-sm font-normal uppercase leading-[19px] tracking-[-1%]">
                  tracer
                </span>
                <span className="font-chakra-petch text-sm font-normal uppercase leading-[19px] tracking-[-1%]">
                  services
                </span>
              </div>
            </div>
            {/* body */}
            <div className="p-4">
              <div className="relative h-[124px] w-full border border-[#E8E8E8] lg:h-[307px]">
                <Image
                  src="/images/failure-inf.png"
                  alt="failure-inf"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex items-start justify-between py-4">
                <div className="space-y-2">
                  <h4 className="max-w-[490px] font-britti-sans text-[40px] font-normal leading-[38px] tracking-[-2%] text-foreground">
                    Failure Presention Assessment
                  </h4>
                  <p className="max-w-[490px] font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base">
                    Assess pipeline failures and their root causes across your
                    entire infrastructure. Understand where disruptions occur
                    and how  to solve them at scale
                  </p>
                </div>
                <PrimaryButton title="Get a Demo" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfrastructureReview;
