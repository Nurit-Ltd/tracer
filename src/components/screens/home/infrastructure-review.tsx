import PrimaryButton from "@/components/ui/primary-button";
import Image from "next/image";
import { infraData, InfraItem } from "@/data/infraData";

const InfrastructureReview = () => {
  return (
    <section className="mt-10">
      <div className="mx-auto max-w-[1440px]">
        {infraData.map((item: InfraItem, index: number) => (
          <div
            key={item.id}
            className="grid grid-cols-2 border-t border-[#E8E8E8]"
          >
            <div className="p-4">
              {index === 0 && (
                <h4 className="max-w-[580px] font-britti-sans text-[40px] font-normal leading-[38px] tracking-[-2%] text-foreground">
                  Infrastructure & Failure Prevention Services: Review the
                  efficiency of your current setup and discover any actionable
                  bottlenecks
                </h4>
              )}
            </div>
            <div className="border-l border-[#E8E8E8]">
              {/* heading */}
              <div className="grid grid-cols-3 items-center justify-between border-b border-[#E8E8E8] px-4 py-[11px]">
                <div className="col-span-2">
                  <span className="font-chakra-petch text-sm font-normal uppercase leading-[19px] tracking-[-1%]">
                    {item.id}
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
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start justify-between py-4">
                  <div className="space-y-2">
                    <h4 className="max-w-[490px] font-britti-sans text-[40px] font-normal leading-[38px] tracking-[-2%] text-foreground">
                      {item.title}
                    </h4>
                    <p className="max-w-[490px] font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base">
                      {item.description}
                    </p>
                  </div>
                  <PrimaryButton title="Get a Demo" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InfrastructureReview;
