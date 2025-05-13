import Image from "next/image";
import React from "react";
import { datastaysData } from "@/components/data/datastaysData"; // Adjust the path if needed

const Datastays = () => {
  return (
    <section className="relative h-[850px] 2xl:h-[900px] overflow-hidden bg-[#FCFCFC] px-4 py-10">
      {/* Full-width #E8E8E8 bar */}
      <div className="">
        <div className="absolute top-75 2xl:top-85 left-0 w-full h-[1px] bg-[#E8E8E8] z-20"></div>
      <div className="absolute top-105 2xl:top-115 left-0 w-full h-[1px] bg-[#E8E8E8] z-20"></div>
      <div className="absolute top-145 2xl:top-155 left-0 w-full h-[1px] bg-[#E8E8E8] z-20"></div>
      <div className="absolute top-175 2xl:top-185 left-0 w-full h-[1px] bg-[#E8E8E8] z-20"></div>
      <div className="absolute top-205 2xl:top-215 left-0 w-full h-[1px] bg-[#E8E8E8] z-20"></div>
      </div>

      <div className="relative mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Decorative black boxes */}
        <div className="absolute -top-10 -right-4 z-0">
          <div className="h-[60px] w-[154px] bg-[#202020] sm:h-[80px] sm:w-[211px] lg:h-[85px] lg:w-[375px] xl:w-[530px]" />
          <div className="-mt-3 ml-7 h-[30px] w-[126px] bg-[#202020] sm:-mt-4 sm:ml-9 sm:h-[40px] sm:w-[175px] lg:ml-[72px] lg:h-[52px] lg:w-[303px] xl:w-[458px]" />
        </div>

        {/* Heading */}
        <div className="relative z-10 pt-[85px] lg:pt-0">
          <h1
            className="font-britti-sans max-w-2xl font-normal leading-tight"
            style={{
              fontSize: "clamp(1.75rem, 2.5vw + 1rem, 3.5rem)",
              lineHeight: "1.2",
            }}
          >
            {datastaysData.heading}
          </h1>
        </div>


        <div className="hidden xl:block">
          <div className="h-[521px] 2xl:h-[520px] w-[1px] bg-[#E8E8E8] absolute 2xl:top-75 top-65 left-0 z-20"></div>
          {/* left content */}
          <div className=" absolute 2xl:top-85 top-75 left-5 flex items-center gap-4">
            <Image 
            src="/images/technology/foldericon.svg"
            width={30}
            height={30}
            className=""
            alt="Folder Icon"
            />
            <h1 className="font-britti-sans font-normal text-[22px] ">Data stays in your hands</h1>
            <p className="absolute font-britti-sans font-normal text-[15px] top-[30px] left-[47px] w-[379px]">Unlike SaaS-based solutions, Tracer never exports data</p>
            <div className="absolute top-[-39px] 2xl:left-[495px] left-[440px] bg-[#E8E8E8] w-[1px] h-[120px]"></div>
            <div className="absolute top-[81px] 2xl:left-[495px] left-[440px] bg-[#E8E8E8] w-[1px] h-[159px]"></div>
          </div>

          <div className="absolute 2xl:top-153 top-145 left-27 flex items-center gap-4">
            <Image
            src="/images/technology/opensource.svg"
            width={30}
            height={30}
            alt="Open Source Icon"
            className="mt-2"
            />
            <h1 className="font-britti-sans font-normal text-[22px] ">Open Source</h1>
            <p className="absolute font-britti-sans font-normal text-[15px] top-[30px] left-[47px] w-[379px]">Transparency and extensibility at every layer </p>
          </div>
          {/* right content */}
          <div className="absolute 2xl:top-115 top-105 left-200 flex items-center gap-4">
           <Image
           src="/images/technology/designed.svg"
            width={30}
            height={30}
            alt="Designed Icon"
            />
            <h1 className="font-britti-sans font-normal text-[22px] ">Designed for regulated industries</h1>
            <p className="absolute font-britti-sans font-normal text-[15px] top-[30px] left-[47px] w-[379px]">Engineered with US DoD, HIPAA, GxP, and GDPR-compliant technologies from the ground up </p>
            <div className="absolute top-[-159px] 2xl:left-[-15px] left-[-20px] bg-[#E8E8E8] w-[1px] h-[120px]"></div>
            <div className="absolute top-[-39px] 2xl:left-[-15px] left-[-20px] bg-[#E8E8E8] w-[1px] h-[159px]"></div>
            <div className="absolute top-[120px] 2xl:left-[-15px] left-[-20px] bg-[#E8E8E8] w-[1px] h-[121px]"></div>
          </div>
          {/* logos */}
          <div className="absolute 2xl:top-155 top-145 left-200 flex items-center gap-4">
            <Image 
            src="/images/technology/hippa.svg"
            width={82}
            height={42}
            alt="HIPAA Icon"
            />
           <div className="absolute top-[-39px] 2xl:left-[96px] left-[102px] bg-[#E8E8E8] w-[1px] h-[121px]"></div>
           <div className="absolute top-[-39px] 2xl:left-[188px] left-[185px] bg-[#E8E8E8] w-[1px] h-[121px]"></div>
          </div>
          <div className="absolute 2xl:top-155 top-145 left-230 flex items-center gap-4">
            <Image
            src="/images/technology/gdpr.svg"
            width={48}
            height={48}
            alt="GDPR Icon"
            />
            <div className="absolute top-[-39px] 2xl:left-[146px] left-[149px] bg-[#E8E8E8] w-[1px] h-[121px]"></div>
          </div>
          <div className="absolute 2xl:top-155 top-145 left-251 flex items-center gap-4">
            <Image 
            src="/images/technology/dod.svg"
            width={48}
            height={48}
            alt="DoD Icon"
            />
          </div>
          {/* Engineered PART */}
          <div className="absolute 2xl:top-183 top-172 left-160 flex items-center gap-4">
            <Image
            src="/images/technology/engineered.svg"
            width={30}
            height={30}
            alt="Engineered Icon"
            />
            <h1 className="font-britti-sans font-normal text-[22px] ">Engineered in Rusts</h1>
            <p className="absolute font-britti-sans font-normal text-[15px] top-[30px] left-[47px] w-[379px]">The safest, most performant systems language ever built </p>
          </div>
          <div className="h-[521px] 2xl:h-[520px] w-[1px] bg-[#E8E8E8] absolute 2xl:top-75 top-65 left-[47%] z-20"></div>
          <div className="h-[521px] 2xl:h-[520px] w-[1px] bg-[#E8E8E8] absolute 2xl:top-75 top-65 right-0 z-20"></div>
           <div className="absolute 2xl:top-[580px] top-[540px] left-[85px] bg-[#E8E8E8] w-[1px] h-[120px]"></div>
        </div>



        {/* Responsive layout for xs to lg */}
<div className="xl:hidden mt-12 space-y-6">
  {datastaysData.cards.map((card, index) => (
    <div
      key={index}
      className="flex items-start border-t border-[#E8E8E8] pt-6"
    >
      <Image
        src={card.icon}
        alt={card.title}
        width={40}
        height={40}
        className="min-w-[40px] h-[40px]"
      />
      <div className="ml-4">
        <h3 className="font-['Britti_Sans'] text-[20px] font-normal leading-[26px] text-[#202020]">
          {card.title}
        </h3>
        <p className="mt-1 font-['Britti_Sans'] text-[15px] leading-[22px] text-[#202020]">
          {card.description}
        </p>
      </div>
    </div>
  ))}

  {/* Logo section */}
  <div className="mt-10 flex flex-wrap gap-4">
    {datastaysData.logos.map((logo, index) => (
      <div
        key={index}
        className="border border-[#E8E8E8] p-3 flex items-center justify-center"
        style={{ width: logo.width + 32 }}
      >
        <Image
          src={logo.icon}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
        />
      </div>
    ))}
  </div>
</div>


        
      </div>
    </section>
  );
};

export default Datastays;
