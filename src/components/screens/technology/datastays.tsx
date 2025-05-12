import Image from "next/image";
import React from "react";

const Datastays = () => {
  return (
    <section className="relative h-[800px] overflow-hidden bg-[#FCFCFC] px-4 py-10">
      <div className="relative mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Decorative boxes inside container but visually out */}
        <div className="absolute -top-10 -right-4 z-0 sm:-top-10 sm:-right-4 lg:-top-10 lg:-right-4">
          {/* First black box */}
          <div className="h-[60px] w-[154px] bg-[#202020] sm:h-[80px] sm:w-[211px] lg:h-[85px] lg:w-[375px] xl:w-[530px]"></div>

          {/* Second black box, offset for layered effect */}
          <div className="-mt-3 ml-7 h-[30px] w-[126px] bg-[#202020] sm:-mt-4 sm:ml-9 sm:h-[40px] sm:w-[175px] lg:-mt-0 lg:ml-[72px] lg:h-[52px] lg:w-[303px] xl:w-[458px]"></div>
        </div>

        {/* Text Content */}
        <div className="relative z-10 pt-[85px] lg:pt-0">
          <h1
            className="font-britti-sans max-w-2xl leading-tight font-normal"
            style={{
              fontSize: "clamp(1.75rem, 2.5vw + 1rem, 3.5rem)",
              lineHeight: "1.2",
            }}
          >
            Data stays in your hands: Unlike SaaS-based solutions, Tracer never
            exports data.
          </h1>
        </div>

        {/* Data stays in your hands  card */}
        <div className="mt-[72px] ml-0 flex h-[103px] 2xl:w-[565px] w-[485px] items-start border border-[#e7e7e7] p-6">
          <Image
            src="/images/technology/foldericon.svg"
            alt="Folder icon"
            width={40}
            height={40}
            className="h-[40px] w-[40px]"
          />
          <div className="ml-[16px]">
            <h3 className="font-['Britti_Sans'] text-[32px] leading-[32px] font-normal text-[#202020]">
              Data stays in your hands
            </h3>
            <p className="mt-[6px] font-['Britti_Sans'] text-[16px] leading-[16px] font-normal text-[#202020]">
              Unlike SaaS-based solutions, Tracer never exports data
            </p>
          </div>
        </div>

        {/* Open Source card */}
        <div className="mt-[112px] ml-[100px] flex h-[103px] 2xl:w-[565px] w-[485px] items-start border border-[#e7e7e7] p-6">
          <Image
            src="/images/technology/opensource.svg"
            alt="Setup icon"
            width={40}
            height={40}
            className="h-[40px] w-[40px]"
          />
          <div className="ml-[16px]">
            <h3 className="font-['Britti_Sans'] text-[32px] leading-[32px] font-normal text-[#202020]">
              Open Source
            </h3>
            <p className="mt-[6px] font-['Britti_Sans'] text-[16px] leading-[16px] font-normal text-[#202020]">
              Transparency and extensibility at every layer
            </p>
          </div>
        </div>

        {/* Engineered in Rust card */}
        <div className="absolute top-[563px] mt-[0px] 2xl:ml-[665px] ml-[585px] flex h-[103px] max-w-[749px] items-start border border-[#e7e7e7] p-6">
          [{" "}
          <Image
            src="/images/technology/engineered.svg"
            alt="Lock icon"
            width={40}
            height={40}
            className="h-[40px] w-[40px]"
          />
          ]
          <div className="ml-[16px]">
            <h3 className="font-['Britti_Sans'] text-[32px] leading-[32px] font-normal text-[#202020]">
              Engineered in Rust
            </h3>
            <p className="mt-[6px] font-['Britti_Sans'] text-[16px] leading-[16px] font-normal text-[#202020]">
              The safest, most performant systems language ever built
            </p>
          </div>
        </div>

        {/* Designed for regulated industries card */}
        <div className="absolute top-[342px] mt-[0px] ml-[775px] flex h-[120px] w-[573px] items-start border border-[#e7e7e7] p-6">
          <Image
            src="/images/technology/designed.svg"
            alt="Chip icon"
            width={40} // Specify width here
            height={40} // Specify height here
            className="h-[40px] w-[40px]"
          />
          <div className="ml-[16px]">
            <h3 className="font-['Britti_Sans'] text-[32px] leading-[32px] font-normal text-[#202020]">
              Designed for regulated industries
            </h3>
            <p className="mt-[6px] font-['Britti_Sans'] text-[16px] leading-[17px] font-normal text-[#202020]">
              Engineered with US DoD, HIPAA, GxP, and GDPR-compliant
              technologies from the ground up
            </p>
          </div>
        </div>
        {/* Compliance logos */}

        {/* first */}
        <div className="absolute top-[461px] left-[921px] flex h-[103px] w-[80px] items-center justify-center border border-[#e7e7e7] p-6">
          <Image
            src="/images/technology/gdpr.svg"
            alt="GDPR logo"
            width={48} // Specify width here
            height={48} // Specify height here
            className="h-[48px] w-[48px]"
          />
        </div>
        {/* second */}
        <div className="absolute top-[461px] left-[807px] flex h-[103px] w-[114px] items-center justify-center border border-[#e7e7e7] p-6">
          <Image
            src="/images/technology/hippa.svg"
            alt="HIPAA logo"
            width={82} // Specify width here
            height={42} // Specify height here
            className="h-[42px] w-[82px]"
          />
        </div>

        {/* third */}
        <div className="absolute top-[461px] left-[1001px] flex h-[103px] w-[80px] items-center justify-center border border-[#e7e7e7] p-6">
          <Image
            src="/images/technology/dod.svg"
            alt="DoD logo"
            width={48} // Specify width here
            height={48} // Specify height here
            className="h-[48px] w-[48px]"
          />
        </div>
      </div>

      {/* Full-width bottom gray line */}
    </section>
  );
};

export default Datastays;
