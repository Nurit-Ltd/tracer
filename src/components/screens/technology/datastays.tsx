import Image from "next/image";
import React from "react";
import { datastaysData } from "@/components/data/datastaysData"; // Adjust the path if needed

const Datastays = () => {
  return (
    <section className="relative h-[800px] overflow-hidden bg-[#FCFCFC] px-4 py-10">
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

        {/* Cards */}
        {datastaysData.cards.map((card, index) => (
          <div
            key={index}
            className={`${
              card.position.includes("absolute") ? card.position : `mt-[72px] ${card.position}`
            } flex items-start border border-[#e7e7e7] p-6 w-[485px] 2xl:w-[565px] ${
              card.position.includes("h-[120px]") ? "h-[120px]" : "h-[103px]"
            }`}
          >
            <Image
              src={card.icon}
              alt={card.title}
              width={40}
              height={40}
              className="h-[40px] w-[40px]"
            />
            <div className="ml-[16px]">
              <h3 className="font-['Britti_Sans'] text-[32px] leading-[32px] font-normal text-[#202020]">
                {card.title}
              </h3>
              <p className="mt-[6px] font-['Britti_Sans'] text-[16px] leading-[16px] font-normal text-[#202020]">
                {card.description}
              </p>
            </div>
          </div>
        ))}

        {/* Logos */}
        {datastaysData.logos.map((logo, index) => (
          <div
            key={index}
            className={`absolute ${logo.className} flex h-[103px] items-center justify-center border border-[#e7e7e7] p-6`}
            style={{ width: logo.width + 32 }} // 32 = padding approximation
          >
            <Image
              src={logo.icon}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className={`h-[${logo.height}px] w-[${logo.width}px]`}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Datastays;
