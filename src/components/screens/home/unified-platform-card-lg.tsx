import Image from "next/image";

const UnifiedPlatformCardLg = () => {
  return (
    <div className="relative">
      <div className="pt-[280px]">
        <div className="relative z-10 hidden w-full md:h-[320px] lg:block xl:h-[400px]">
          <Image
            src="/images/unified-bg-bottom.png"
            alt="unified-bg-bottom"
            fill
            className="xl:object-center"
            priority
          />
        </div>
      </div>
      <div className="absolute left-4 top-[150px] xl:left-[35px] xl:top-[210px]">
        <div className="relative h-fit max-w-[280px] space-y-6 border-l border-[#E8E8E8] pl-3 md:pl-4 xl:max-w-[330px]">
          <span
            className="font-chakra-petch text-sm font-normal uppercase leading-[19px] text-foreground md:text-base"
            style={{ letterSpacing: "-0.01em" }}
          >
            _Tracer Intelligence
          </span>
          <div className="space-y-2">
            <p
              className="max-w-[550px] font-britti-sans text-base font-normal leading-4 text-foreground md:text-2xl md:leading-[24px] xl:max-w-max"
              style={{ letterSpacing: "-0.01em" }}
            >
              Total Visibility into Computational Infrastructure
            </p>
            <p className="max-w-[550px] font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base xl:max-w-max">
              Gain real-time, granular insights into every workload and process,
              independent of coding language, cloud structure or location
            </p>
          </div>
          <div className="absolute bottom-[-77px] left-[-1px] z-30 xl:bottom-[-105px]">
            <div className="w-[240px] xl:w-[323px]">
              <Image
                src="/images/line-35.svg"
                alt="line-35"
                width={323}
                height={104}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[35%] top-[35px] xl:left-[39%] xl:top-[70px]">
        <div className="relative h-fit max-w-[280px] space-y-6 border-l border-[#E8E8E8] pl-3 md:pl-4 xl:max-w-[330px]">
          <span
            className="font-chakra-petch text-sm font-normal uppercase leading-[19px] text-foreground md:text-base"
            style={{ letterSpacing: "-0.01em" }}
          >
            _Tracer Performance
          </span>
          <div className="space-y-2">
            <p
              className="max-w-[550px] font-britti-sans text-base font-normal leading-4 text-foreground md:text-2xl md:leading-[24px] xl:max-w-max"
              style={{ letterSpacing: "-0.01em" }}
            >
              Predict and optimize compute requirements
            </p>
            <p className="max-w-[550px] font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base xl:max-w-max">
              Forecast the exact running time and compute needs of pipelines.
              Further optimize your underutilized instances and increase the
              usage of AI models in a cost-efficient manner
            </p>
          </div>
          <div className="absolute bottom-[-102px] left-[-1px] z-30">
            <Image
              src="/images/line-52.svg"
              alt="line-35"
              height={104}
              width={93}
            />
          </div>
        </div>
      </div>
      <div className="absolute right-4 top-[155px] xl:right-[30px] xl:top-[140px] [@media(min-width:1380px)]:right-[75px] [@media(min-width:1380px)]:top-[145px]">
        <div className="relative h-fit max-w-[280px] space-y-6 border-l border-[#E8E8E8] pl-3 md:pl-4 xl:max-w-[300px]">
          <span
            className="font-chakra-petch text-sm font-normal uppercase leading-[19px] text-foreground md:text-base"
            style={{ letterSpacing: "-0.01em" }}
          >
            _Tracer Debug
          </span>
          <div className="space-y-2">
            <p
              className="max-w-[550px] font-britti-sans text-base font-normal leading-4 text-foreground md:text-2xl md:leading-[24px] xl:max-w-max"
              style={{ letterSpacing: "-0.01em" }}
            >
              Fix issues Instantly
            </p>
            <p className="max-w-[550px] font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base xl:max-w-max">
              Gain deep insights into the root causes of bugs across all
              analyses, recognise the error type, and solve instantly
            </p>
          </div>
          <div className="absolute bottom-[-160px] left-[-100px] z-30 xl:bottom-[-192px] xl:left-[-172px]">
            <div className="h-[160px] w-[100px] xl:h-[193px] xl:w-[173px]">
              <Image
                src="/images/line-54.svg"
                alt="line-54"
                height={193}
                width={173}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnifiedPlatformCardLg;
