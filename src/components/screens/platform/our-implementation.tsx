const OurImplementation = () => {
  return (
    <section>
      <div className="mx-auto max-w-[1440px]">
        <div className="h-[880px] w-full bg-[url('/images/platform/line-bg-two.svg')] bg-cover bg-no-repeat">
          <div className="bg-foreground h-[45px] w-[33%] md:h-[54px]"></div>
          <div className="px-4 pt-[108px]">
            <div className="flex items-end justify-between">
              <h2 className="font-britti-sans text-foreground max-w-[835px] text-[96px] leading-[80px] font-normal tracking-[-4%]">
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
            <div className="grid grid-cols-6 gap-6 pt-20">
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div className="flex h-[215px] items-center justify-center border p-4"></div>
              <div className="flex h-[215px] items-center justify-center border p-4"></div>
              <div className="flex h-[215px] items-center justify-center border p-4"></div>
              <div className="flex h-[215px] items-center justify-center border p-4"></div>
              <div className="flex h-[215px] items-center justify-center border p-4"></div>
              <div></div>
              <div></div>
              <div className="flex h-[215px] items-center justify-center border p-4"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurImplementation;
