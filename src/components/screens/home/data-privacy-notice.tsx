import Image from "next/image";

const DataPrivacyNotice = () => {
  return (
    <section className="bg-foreground">
      <div className="container_fluid">
        <div className="py-[88px]">
          <div className="flex flex-col xl:flex-row xl:gap-12">
            <h3
              className="hidden whitespace-nowrap font-chakra-petch text-[112px] font-normal leading-[104px] text-background md:block"
              style={{ letterSpacing: "-0.09em" }}
            >
              Your data
            </h3>
            <div>
              <div>
                <div className="hidden md:block">
                  <h3
                    className="mt-[-20px] font-chakra-petch text-[112px] font-normal leading-[104px] tracking-[-9%] text-background xl:mt-0"
                    style={{ letterSpacing: "-0.09em" }}
                  >
                    never leaves
                  </h3>
                  <h3
                    className="mt-[-24px] font-chakra-petch text-[112px] font-normal leading-[104px] tracking-[-9%] text-background"
                    style={{ letterSpacing: "-0.09em" }}
                  >
                    your systems
                  </h3>
                </div>
                <p className="mt-4 max-w-[453px] font-britti-sans text-xl font-normal leading-[22px] tracking-[2%] text-background">
                  We don’t want to just pass your security checks: Tracer is
                  built with security-by-design
                </p>

                <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-8 border border-[#404040] p-4">
                    <div className="flex items-center justify-end">
                      <Image
                        src="/images/cloud.svg"
                        alt="cloud-img"
                        width={48}
                        height={48}
                        className="object-contain md:h-[72px] md:w-[72px]"
                        priority
                      />
                    </div>
                    <div className="space-y-2">
                      <h5 className="font-britti-sans text-[32px] font-normal leading-[30px] tracking-[-1%] text-background">
                        Bring your Own Cloud
                      </h5>
                      <p className="font-britti-sans text-base font-normal leading-[17px] text-background">
                        Totally run on your own cloud systems with minimal
                        overhead
                      </p>
                    </div>
                  </div>
                  <div className="space-y-8 border border-[#404040] p-4">
                    <div className="flex items-center justify-end">
                      <Image
                        src="/images/lock-closed.svg"
                        alt="cloud-img"
                        width={48}
                        height={48}
                        className="object-contain md:h-[72px] md:w-[72px]"
                        priority
                      />
                    </div>
                    <div className="space-y-2">
                      <h5 className="font-britti-sans text-[32px] font-normal leading-[30px] tracking-[-1%] text-background">
                        Secure Data
                      </h5>
                      <p className="font-britti-sans text-base font-normal leading-[17px] text-background">
                        No data or calculations ever leave your systems
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataPrivacyNotice;
