import { datastaysData } from "@/data/datastaysData";
import Image from "next/image";
import React from "react";

const Datastays = () => {
  return (
    <section className="relative h-[1075px] overflow-hidden bg-[#FCFCFC] px-4 py-10 sm:h-[980px] lg:h-[850px] 2xl:h-[900px]">
      {/* Full-width #E8E8E8 bar */}
      <div className="hidden lg:block">
        <div className="absolute left-0 top-[300px] z-20 h-[1px] w-full bg-[#E8E8E8] 2xl:top-[340px]"></div>
        <div className=" absolute left-0 top-[420px] z-20 h-[1px] w-full bg-[#E8E8E8] 2xl:top-[460px]"></div>
        <div className="absolute left-0 top-[495px] z-20 block h-[1px] w-full bg-[#E8E8E8] lg:hidden"></div>
        <div className="absolute left-0 top-[580px] z-20 h-[1px] w-full bg-[#E8E8E8] 2xl:top-[620px]"></div>
        <div className="absolute left-0 top-[700px] z-20 h-[1px] w-full bg-[#E8E8E8] 2xl:top-[740px]"></div>
        <div className="absolute left-0 top-[820px] z-20 h-[1px] w-full bg-[#E8E8E8] 2xl:top-[860px]"></div>
      </div>
      {/* <div className="lg:hidden block">
        <div className="bg-[#E8E8E8] w-[105vw] h-[1px] absolute top-[290px] sm:top-[239px] left-0 -ml-4 z-20 "></div>
        <div className="bg-[#E8E8E8] w-[105vw] h-[1px] absolute top-[440px] left-0 sm:top-[370px] -ml-4 z-20 "></div>
        <div className="bg-[#E8E8E8] w-[105vw] h-[1px] absolute top-[465px] left-0 sm:top-[394px] -ml-4 z-20 "></div>
        <div className="bg-[#E8E8E8] w-[105vw] h-[1px] absolute top-[625px] left-0 sm:top-[515px] -ml-4 z-20 "></div>
        <div className="bg-[#E8E8E8] w-[105vw] h-[1px] absolute top-[702px] left-0 sm:top-[591px] -ml-4 z-20 "></div>
        <div className="bg-[#E8E8E8] w-[105vw] h-[1px] absolute top-[727px] left-0 sm:top-[615px] -ml-4 z-20 "></div>
        <div className="bg-[#E8E8E8] w-[105vw] h-[1px] absolute top-[856px] left-0 sm:top-[745px] -ml-4 z-20 "></div>
        <div className="bg-[#E8E8E8] w-[105vw] h-[1px] absolute top-[881px] left-0 sm:top-[769px] -ml-4 z-20 "></div>
        <div className="bg-[#E8E8E8] w-[105vw] h-[1px] absolute top-[1040px] left-0 sm:top-[909px] -ml-4 z-20 "></div>
      </div> */}

      <div className="relative mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Decorative black boxes */}
        <div className="absolute -right-4 -top-10 z-0">
          <div className="h-[60px] w-[154px] bg-[#202020] sm:h-[80px] sm:w-[211px] lg:h-[85px] lg:w-[375px] xl:w-[530px]" />
          <div className="-mt-3 ml-7 h-[30px] w-[126px] bg-[#202020] sm:-mt-4 sm:ml-9 sm:h-[40px] sm:w-[175px] lg:ml-[72px] lg:h-[52px] lg:w-[303px] xl:w-[458px]" />
        </div>

        {/* Heading */}
        <div className="relative z-10 pt-[85px] lg:pt-0">
          <h1
            className="max-w-2xl font-britti-sans font-normal leading-tight"
            style={{
              fontSize: "clamp(1.75rem, 2.5vw + 1rem, 3.5rem)",
              lineHeight: "1.2",
            }}
          >
            {datastaysData.heading}
          </h1>
        </div>

        <div className="hidden lg:block">
          <div className="absolute left-0 top-[260px] z-20 h-[521px] w-[1px] bg-[#E8E8E8] 2xl:top-[300px] 2xl:h-[520px]"></div>
          {/* left content */}
          <div className="absolute left-5 top-[300px] flex items-center gap-4 2xl:top-[340px]">
            <Image
              src="/images/technology/foldericon.svg"
              width={30}
              height={30}
              className=""
              alt="Folder Icon"
            />
            <h1 className="font-britti-sans font-normal lg:text-[18px] xl:text-[22px]">
              Data stays in your hands
            </h1>
            <p className="absolute left-[47px] top-[30px] w-[379px] font-britti-sans font-normal lg:text-[12px] xl:text-[15px]">
              Unlike SaaS-based solutions, Tracer never exports data
            </p>
            <div className="absolute top-[-39px] h-[120px] w-[1px] bg-[#E8E8E8] lg:left-[365px] xl:left-[440px] 2xl:left-[495px]"></div>
            <div className="absolute top-[81px] h-[159px] w-[1px] bg-[#E8E8E8] lg:left-[365px] xl:left-[440px] 2xl:left-[495px]"></div>
          </div>

          <div className="absolute top-[580px] flex items-center gap-4 lg:left-[98px] xl:left-[108px] 2xl:top-[612px]">
            <Image
              src="/images/technology/opensource.svg"
              width={30}
              height={30}
              alt="Open Source Icon"
              className="mt-2"
            />
            <h1 className="font-normallg:text-[18px] font-britti-sans xl:text-[22px]">
              Open Source
            </h1>
            <p className="absolute left-[47px] top-[30px] w-[379px] font-britti-sans font-normal lg:text-[12px] xl:text-[15px]">
              Transparency and extensibility at every layer{" "}
            </p>
          </div>
          {/* right content */}
          <div className="absolute top-[420px] flex items-center gap-4 lg:left-[600px] xl:left-[800px] 2xl:top-[460px]">
            <Image
              src="/images/technology/designed.svg"
              width={30}
              height={30}
              alt="Designed Icon"
            />
            <h1 className="font-britti-sans font-normal lg:text-[18px] xl:text-[22px]">
              Designed for regulated industries
            </h1>
            <p className="absolute left-[47px] top-[30px] font-britti-sans font-normal lg:w-[277px] lg:text-[12px] xl:w-[379px] xl:text-[15px]">
              Engineered with US DoD, HIPAA, GxP, and GDPR-compliant
              technologies from the ground up{" "}
            </p>
            <div className="absolute top-[-159px] h-[120px] w-[1px] bg-[#E8E8E8] lg:left-[-16px] xl:left-[-20px] 2xl:left-[-15px]"></div>
            <div className="absolute top-[-39px] h-[159px] w-[1px] bg-[#E8E8E8] lg:left-[-16px] xl:left-[-20px] 2xl:left-[-15px]"></div>
            <div className="absolute top-[120px] h-[121px] w-[1px] bg-[#E8E8E8] lg:left-[-16px] xl:left-[-20px] 2xl:left-[-15px]"></div>
          </div>
          {/* logos */}
          <div className="absolute top-[580px] flex items-center gap-4 lg:left-[605px] xl:left-[800px] 2xl:top-[620px]">
            <Image
              src="/images/technology/hippa.svg"
              width={82}
              height={42}
              alt="HIPAA Icon"
            />
            <div className="absolute left-[102px] top-[-39px] h-[121px] w-[1px] bg-[#E8E8E8] 2xl:left-[96px]"></div>
            <div className="absolute left-[185px] top-[-39px] h-[121px] w-[1px] bg-[#E8E8E8] 2xl:left-[188px]"></div>
          </div>
          <div className="absolute top-[580px] flex items-center gap-4 lg:left-[724px] xl:left-[920px] 2xl:top-[620px]">
            <Image
              src="/images/technology/gdpr.svg"
              width={48}
              height={48}
              alt="GDPR Icon"
            />
            <div className="absolute left-[149px] top-[-39px] h-[121px] w-[1px] bg-[#E8E8E8] 2xl:left-[146px]"></div>
          </div>
          <div className="absolute top-[580px] flex items-center gap-4 lg:left-[809px] xl:left-[1004px] 2xl:top-[620px]">
            <Image
              src="/images/technology/dod.webp"
              width={48}
              height={48}
              alt="DoD Icon"
            />
          </div>
          {/* Engineered PART */}
          <div className="absolute top-[688px] flex items-center gap-4 lg:left-[477px] xl:left-[640px] 2xl:top-[732px]">
            <Image
              src="/images/technology/engineered.svg"
              width={30}
              height={30}
              alt="Engineered Icon"
            />
            <h1 className="font-britti-sans font-normal lg:text-[18px] xl:text-[22px]">
              Engineered in Rusts
            </h1>
            <p className="absolute left-[47px] top-[30px] w-[379px] font-britti-sans font-normal lg:text-[12px] xl:text-[15px]">
              The safest, most performant systems language ever built{" "}
            </p>
          </div>
          <div className="absolute top-[260px] z-20 h-[521px] w-[1px] bg-[#E8E8E8] lg:left-[460px] xl:left-[618px] 2xl:top-[300px] 2xl:h-[520px]"></div>
          <div className="absolute right-0 top-[260px] z-20 h-[521px] w-[1px] bg-[#E8E8E8] 2xl:top-[300px] 2xl:h-[520px]"></div>
          <div className="absolute top-[540px] h-[120px] w-[1px] bg-[#E8E8E8] lg:left-[80px] xl:left-[85px] 2xl:top-[580px]"></div>
        </div>

        {/* Responsive layout for xs to md */}
        <div className="block space-y-6 py-8   lg:hidden">
      {/* Feature Card List */}
      {[
        {
          icon: "/images/technology/foldericon.svg",
          title: "Data stays in your hands",
          description: "Unlike SaaS-based solutions, Tracer never exports data",
        },
        {
          icon: "/images/technology/designed.svg",
          title: "Designed for regulated industries",
          description:
            "Engineered with US DoD, HIPAA, GxP, and GDPR-compliant technologies from the ground up",
          logos: [
            {
              src: "/images/technology/hippa.svg",
              alt: "HIPAA",
              width: 82,
              height: 42,
            },
            {
              src: "/images/technology/gdpr.svg",
              alt: "GDPR",
              width: 48,
              height: 48,
            },
            {
              src: "/images/technology/dod.webp",
              alt: "DoD",
              width: 48,
              height: 48,
            },
          ],
        },
        {
          icon: "/images/technology/opensource.svg",
          title: "Open Source",
          description: "Transparency and extensibility at every layer",
        },
        {
          icon: "/images/technology/engineered.svg",
          title: "Engineered in Rust",
          description: "The safest, most performant systems language ever built",
        },
      ].map((card, index) => (
        <div
          key={index}
          className=" border border-[#E8E8E8]  p-4 "
        >
          <div className="mb-3">
            <Image
              src={card.icon}
              alt={`${card.title} Icon`}
              width={30}
              height={30}
              className="w-8 h-auto"
            />
          </div>
          <h2 className="text-[18px] font-britti-sans font-normal mb-2">{card.title}</h2>
          <p className="text-sm text-gray-700 font-normal font-britti-sans leading-[20px]">{card.description}</p>

          {card.logos && (
            <div className="mt-4 flex gap-4 items-center">
              {card.logos.map((logo, i) => (
                <Image
                  key={i}
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="h-auto"
                />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
      </div>
    </section>
  );
};

export default Datastays;
