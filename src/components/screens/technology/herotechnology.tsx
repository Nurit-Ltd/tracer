"use client";

import { heroTechnologyData } from "@/data/heroTechnologyData";
import Image from "next/image";
import React from "react";

export interface HeroTechnologyData {
  heading: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  mobImageSrc: string;
  backgroundImage: string;
}

interface HeroSectionProps {
  data?: HeroTechnologyData; // Make optional
  className?: string;
}

const HeroTechnology: React.FC<HeroSectionProps> = ({
  data = heroTechnologyData, // fallback default here
  className = "",
}) => {
  const {
    heading,
    description,
    imageSrc,
    imageAlt,
    backgroundImage,
    mobImageSrc,
  } = data;

  return (
    <section
      className={`relative overflow-hidden pb-12 pt-[150px] md:pt-[275px] lg:pt-[150px] ${className}`}
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full xl:max-w-6xl">
          <h1 className="mb-10 max-w-full pt-[55px] font-britti-sans text-[48px] font-normal leading-[1.05] text-black sm:pt-[40px] sm:text-[56px] md:text-[72px] lg:pt-0 lg:text-[69px] xl:text-[85px]">
            {heading}
          </h1>

          {/* Desktop text box and blocks */}
          <div className="relative hidden lg:block">
            <div className="absolute left-0 top-[-90px] z-0 h-[415px] bg-[#202020] lg:w-[325px] xl:w-[393px]" />
            <div className="absolute left-0 top-[-170px] z-0 h-[82px] bg-[#202020] lg:w-[255px] xl:w-[309px]" />
            <div className="relative z-10 mt-[185px] w-[390px] max-w-full border border-gray-200 bg-white p-[8px] shadow-md lg:ml-[245px] xl:ml-[300px]">
              <p className="font-britti-sans text-[16px] font-normal leading-[17px] text-gray-800">
                {description}
              </p>
            </div>
          </div>

          {/* Mobile version */}
          <div className="relative block h-[175px] sm:h-[335px] lg:hidden">
            <div className="absolute left-[-16px] top-[15px] z-0 h-[415px] w-[635px] bg-[#202020] sm:left-[-150px] sm:top-[130px] sm:w-[830px] md:top-[75px] md:w-[1030px]" />
            <div className="absolute left-[-16px] top-[-30px] z-0 h-[50px] w-[310px] bg-[#202020] sm:left-[-150px] sm:top-[80px] sm:w-[600px] md:top-[25px] md:w-[685px]" />
            <div className="relative top-[55px] sm:pt-[35px] sm:text-center mx-auto mt-6 h-[128px] w-[288px] border border-gray-200 bg-white p-[8px] shadow-md sm:top-[190px] sm:w-[320px] md:top-[155px] md:w-[352px] lg:hidden">
              <p className="max-w-[272px] text-[16px] text-[#202020] sm:max-w-[304px] sm:text-[16px] sm:leading-[18px] md:max-w-[336px] md:text-[16px] md:leading-[19px]">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Image */}
      <div className="absolute right-[-5%] min-[2560px]:top-[-15%] z-0 hidden aspect-[4/3] lg:top-[215px] lg:block lg:w-[60%] xl:right-0 xl:top-[170px] 2xl:-top-5">
        <div className="relative h-full w-full opacity-90">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-contain"
            sizes="(min-width: 1024px) 60vw, 100vw"
            priority
          />
        </div>
      </div>

      {/* Mobile Image */}
      <div className="absolute right-0 top-0 z-0 block w-full lg:hidden">
        <Image
          src={mobImageSrc}
          alt={imageAlt}
          width={1000}
          height={600}
          className="h-auto w-full object-contain"
        />
      </div>
    </section>
  );
};

export default HeroTechnology;
