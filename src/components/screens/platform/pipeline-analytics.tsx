import Image from "next/image";

const PipelineAnalytics = () => {
  return (
    <section className="border-t border-[#E8E8E8]">
      <div className="container_fluid">
        <div className="pt-[127px]">
          <h2 className="text-foreground font-britti-sans text-[96px] leading-[80px] font-normal tracking-[-4%]">
            Gain full visibility into pipeline performance, cost, usage and
             turn insights into better decisions.
          </h2>
          <div className="grid grid-cols-3 gap-x-6 gap-y-10">
            <div className="space-y-12 border border-[#E8E8E8] bg-[#FCFCFC] p-4">
              <Image
                src={"/icons/platform/computer.svg"}
                alt={"computer"}
                width={40}
                height={40}
                className="object-contain md:h-[56px] md:w-[56px]"
                priority
              />
              <div className="space-y-2">
                <h5 className="font-britti-sans text-foreground text-[32px] leading-[30px] font-normal tracking-[-1%]">
                  Compute Requirement Predictor
                </h5>
                <p className="font-britti-sans text-foreground text-sm leading-[17px] font-normal md:text-base">
                  Accurately predict how much CPU, RAM, and memory  any pipeline
                  needs for any file size and tools
                </p>
              </div>
            </div>
            <div className="space-y-12 border border-[#E8E8E8] bg-[#FCFCFC] p-4">
              <Image
                src={"/icons/platform/computer-setting.svg"}
                alt={"computer-setting"}
                width={40}
                height={40}
                className="object-contain md:h-[56px] md:w-[56px]"
                priority
              />
              <div className="space-y-2">
                <h5 className="font-britti-sans text-foreground text-[32px] leading-[30px] font-normal tracking-[-1%]">
                  Bottleneck center
                </h5>
                <p className="font-britti-sans text-foreground text-sm leading-[17px] font-normal md:text-base">
                  Review the compute bottlenecks across your organisation,
                  recognizing underutlized instances, slow tools,  and low
                  performance
                </p>
              </div>
            </div>
            <div className="space-y-12 border border-[#E8E8E8] bg-[#FCFCFC] p-4">
              <Image
                src={"/icons/platform/eye-pipeline.svg"}
                alt={"eye-pipeline"}
                width={40}
                height={40}
                className="object-contain md:h-[56px] md:w-[56px]"
                priority
              />
              <div className="space-y-2">
                <h5 className="font-britti-sans text-foreground text-[32px] leading-[30px] font-normal tracking-[-1%]">
                  Democratize pipeline knowledge
                </h5>
                <p className="font-britti-sans text-foreground text-sm leading-[17px] font-normal md:text-base">
                  Share real-time pipeline status with all team member  for
                  ultimate visibility
                </p>
              </div>
            </div>
            <div></div>
            <div></div>
            <div className="space-y-12 border border-[#E8E8E8] bg-[#FCFCFC] p-4">
              <Image
                src={"/icons/platform/eye-pipeline.svg"}
                alt={"eye-pipeline"}
                width={40}
                height={40}
                className="object-contain md:h-[56px] md:w-[56px]"
                priority
              />
              <div className="space-y-2">
                <h5 className="font-britti-sans text-foreground text-[32px] leading-[30px] font-normal tracking-[-1%]">
                  Democratize pipeline knowledge
                </h5>
                <p className="font-britti-sans text-foreground text-sm leading-[17px] font-normal md:text-base">
                  Share real-time pipeline status with all team member  for
                  ultimate visibility
                </p>
              </div>
            </div>
            <div></div>
            <div className="space-y-12 border border-[#E8E8E8] bg-[#FCFCFC] p-4">
              <Image
                src={"/icons/platform/cloud.svg"}
                alt={"eye-pipeline"}
                width={40}
                height={40}
                className="object-contain md:h-[56px] md:w-[56px]"
                priority
              />
              <div className="space-y-2">
                <h5 className="font-britti-sans text-foreground text-[32px] leading-[30px] font-normal tracking-[-1%]">
                  Cloud Cost Dashboard
                </h5>
                <p className="font-britti-sans text-foreground text-sm leading-[17px] font-normal md:text-base">
                  Review where your cloud costs are coming from - across
                  department to sub-tool level and everything in between
                </p>
              </div>
            </div>
            <div className="space-y-12 border border-[#E8E8E8] bg-[#FCFCFC] p-4">
              <Image
                src={"/icons/platform/camera-ph.svg"}
                alt={"eye-pipeline"}
                width={40}
                height={40}
                className="object-contain md:h-[56px] md:w-[56px]"
                priority
              />
              <div className="space-y-2">
                <h5 className="font-britti-sans text-foreground text-[32px] leading-[30px] font-normal tracking-[-1%]">
                  System of record
                </h5>
                <p className="font-britti-sans text-foreground text-sm leading-[17px] font-normal md:text-base">
                  Know what analysis you did, yesterday, last month,  and years
                  back
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PipelineAnalytics;
