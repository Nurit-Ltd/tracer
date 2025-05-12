"use client";

import Image from "next/image";
import React from "react";

interface HeroSectionProps {
  className?: string;
  heading?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  backgroundColor?: string;
  mobImageSrc?: string;
}

const HeroTechnology: React.FC<HeroSectionProps> = ({
  className = "",
  heading = `Extraordinary HPC Performance for Extraordinary Science`,
  description = `Understanding highly parallelised workloads running on distributed supercomputers is very difficult. Tracer combines cutting-edge technological advances with the deep understanding of scientific industries to go from a black box to insights.`,
  imageSrc = "/images/technology/img_traverfoto280420255.svg",
  imageAlt = "Tracer Aircraft Visualization",
  backgroundColor = "bg-white",
  mobImageSrc = "/images/technology/mobplane.svg",
}) => {
  return (
    <section
      className={`relative overflow-hidden pt-[150px] pb-12 md:pt-[275px] lg:pt-[150px] ${backgroundColor} ${className}`}
    >
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full xl:max-w-6xl">
          {/* Heading now before design */}
          <h1 className="font-britti-sans mb-10 max-w-full pt-[55px] text-[48px] leading-[1.05] font-normal text-black sm:pt-[40px] sm:text-[56px] md:text-[72px] lg:pt-0 lg:text-[69px] xl:text-[85px]">
            {heading}
          </h1>

          {/* Description and black boxes */}
          <div className="relative hidden lg:block">
            <div className="absolute top-[-90px] left-0 z-0 h-[415px] bg-[#202020] lg:w-[325px] xl:w-[393px]" />
            <div className="absolute top-[-170px] left-0 z-0 h-[82px] bg-[#202020] lg:w-[255px] xl:w-[309px]" />
            <div className="relative z-10 mt-[185px] w-[390px] max-w-full border border-gray-200 bg-white p-[8px] shadow-md lg:ml-[245px] xl:ml-[300px]">
              <p className="font-britti-sans text-[16px] leading-[17px] font-normal text-gray-800">
                {description}
              </p>
            </div>
          </div>

          {/* Mobile description */}
          <div className="relative block h-[175px] sm:h-[335px] lg:hidden">
            <div className="absolute top-[15px] left-[-16px] z-0 h-[415px] w-[635px] bg-[#202020] sm:top-[130px] sm:left-[-150px] sm:w-[830px] md:top-[75px] md:w-[1030px]" />
            <div className="absolute top-[-30px] left-[-16px] z-0 h-[50px] w-[310px] bg-[#202020] sm:top-[80px] sm:left-[-150px] sm:w-[600px] md:top-[25px] md:w-[685px]" />
            <div className="relative top-[55px] mx-auto mt-6 h-[128px] w-[288px] border border-gray-200 bg-white p-[8px] shadow-md sm:top-[190px] sm:w-[320px] md:top-[155px] md:w-[352px] lg:hidden">
              <p className="max-w-[272px] text-[16px] text-[#202020] sm:max-w-[304px] sm:text-[16px] sm:leading-[18px] md:max-w-[336px] md:text-[16px] md:leading-[19px]">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Hero image (desktop) */}
      <div className="absolute right-[-5%] z-0 hidden aspect-[4/3] lg:top-[215px] lg:block lg:w-[60%] xl:top-[170px] xl:right-0 2xl:-top-5">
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

      {/* Mobile hero image */}
      <div className="absolute top-0 right-0 z-0 block w-full lg:hidden">
        <Image
          src={mobImageSrc}
          alt={imageAlt}
          width={1000} // Replace with actual image width
          height={600} // Replace with actual image height
          className="h-auto w-full object-contain"
        />
      </div>
    </section>
  );
};

export default HeroTechnology;
