import ImplementationCard from "./implementation-card";

const OurImplementation = () => {
  return (
    <section>
      <div className="mx-auto max-w-[1440px]">
        <div className="h-[880px] w-full bg-[url('/images/platform/line-bg-two.svg')] bg-cover bg-no-repeat">
          <div className="bg-foreground h-[45px] w-[33%] md:h-[54px]"></div>
          <div className="px-4 pt-[108px]">
            <div className="flex flex-col items-end justify-between lg:flex-row">
              <h2 className="font-britti-sans text-foreground max-w-[835px] text-[40px] leading-[32px] font-normal tracking-[-4%] lg:text-[96px] lg:leading-[80px]">
                Our Implementation takes 1 line of code
              </h2>
              <div className="space-y-2">
                <p className="font-britti-sans text-foreground max-w-[453px] text-sm leading-[17px] font-normal md:text-base">
                  Tracer connects through 1 line of code straight with your
                  kernel-level system. It works instantly once copied into your
                  Docker file  or outside the file.
                </p>
                <p className="font-britti-sans text-foreground max-w-[440px] text-sm leading-[17px] font-normal md:text-base">
                  Our integration platform enables real-time sharing of DevOps
                  findings across all your systems, apps, and services, to
                  fasten  AI adoption and to enable a new dawn of science.
                </p>
              </div>
            </div>
            <ImplementationCard />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurImplementation;
