"use client";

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
      className={`relative overflow-hidden pb-12 pt-[150px] md:pt-[275px] lg:pt-[150px] ${backgroundColor} ${className}`}
    >
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full xl:max-w-6xl">
          {/* Heading now before design */}
          <h1 className="mb-10 max-w-full pt-[55px] font-britti-sans text-[48px] font-normal leading-[1.05] text-black sm:pt-[40px] sm:text-[56px] md:text-[72px] lg:pt-0 lg:text-[69px] xl:text-[85px]">
            {heading}
          </h1>

          {/* Description and black boxes */}
          <div className="relative hidden lg:block">
            <div className="absolute left-0 top-[-90px] z-0 h-[415px] bg-[#202020] lg:w-[325px] xl:w-[393px]" />
            <div className="absolute left-0 top-[-170px] z-0 h-[82px] bg-[#202020] lg:w-[255px] xl:w-[309px]" />
            <div className="relative z-10 mt-[185px] w-[390px] max-w-full border border-gray-200 bg-white p-[8px] shadow-md lg:ml-[245px] xl:ml-[300px]">
              <p className="font-britti-sans text-[16px] font-normal leading-[17px] text-gray-800">
                {description}
              </p>
            </div>
          </div>

          {/* Mobile description */}
          <div className="relative block h-[175px] sm:h-[335px] lg:hidden">
            <div className="absolute left-[-16px] top-[15px] z-0 h-[415px] w-[635px] bg-[#202020] sm:left-[-150px] sm:top-[130px] sm:w-[830px] md:top-[75px] md:w-[1030px]" />
            <div className="absolute left-[-16px] top-[-30px] z-0 h-[50px] w-[310px] bg-[#202020] sm:left-[-150px] sm:top-[80px] sm:w-[600px] md:top-[25px] md:w-[685px]" />
            <div className="relative top-[55px] mx-auto mt-6 h-[128px] w-[288px] border border-gray-200 bg-white p-[8px] shadow-md sm:top-[190px] sm:w-[320px] md:top-[155px] md:w-[352px] lg:hidden">
              <p className="max-w-[272px] text-[16px] text-[#202020] sm:max-w-[304px] sm:text-[16px] sm:leading-[18px] md:max-w-[336px] md:text-[16px] md:leading-[19px]">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Hero image (desktop) */}
      <div className="absolute right-[-5%] z-0 hidden h-[835px] w-[100%] opacity-90 lg:top-[215px] lg:block lg:w-[60%] xl:right-0 xl:top-[170px] 2xl:-top-5">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="h-auto w-full object-contain"
        />
      </div>

      {/* Mobile hero image */}
      <div className="absolute right-0 top-0 z-0 block w-full lg:hidden">
        <img
          className="h-auto w-full object-contain"
          src={mobImageSrc}
          alt={imageAlt}
        />
      </div>
    </section>
  );
};

export default HeroTechnology;
