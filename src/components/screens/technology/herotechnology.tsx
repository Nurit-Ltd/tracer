'use client';

import React from 'react';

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
  className = '',
  heading = `Extraordinary HPC Performance for Extraordinary Science`,
  description = `Understanding highly parallelised workloads running on distributed supercomputers is very difficult. Tracer combines cutting-edge technological advances with the deep understanding of scientific industries to go from a black box to insights.`,
  imageSrc = '/images/technology/img_traverfoto280420255.svg',
  imageAlt = 'Tracer Aircraft Visualization',
  backgroundColor = 'bg-white',
  mobImageSrc = '/images/technology/mobplane.svg',
}) => {
  return (
    <section className={`relative md:pt-[275px]  lg:pt-[150px] pt-[150px] pb-12 overflow-hidden ${backgroundColor} ${className}`}>
      <div className="container mx-auto relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="w-full xl:max-w-6xl">
          {/* Heading now before design */}
          <h1 className="text-[48px] pt-[55px] sm:pt-[40px] lg:pt-0 font-britti-sans sm:text-[56px] md:text-[72px] lg:text-[69px] xl:text-[85px] leading-[1.05] text-black font-normal max-w-full mb-10">
            {heading}
          </h1>

          {/* Description and black boxes */}
          <div className="relative hidden lg:block">
            <div className="absolute top-[-90px] left-0 xl:w-[393px] lg:w-[325px] h-[415px] bg-[#202020] z-0" />
            <div className="absolute top-[-170px] left-0 xl:w-[309px] lg:w-[255px] h-[82px] bg-[#202020] z-0" />
            <div className="relative z-10 border border-gray-200 bg-white lg:ml-[245px] xl:ml-[300px] mt-[185px] w-[390px] p-[8px] max-w-full shadow-md">
              <p className="text-[16px] font-normal font-britti-sans leading-[17px] text-gray-800">{description}</p>
            </div>
          </div>

          {/* Mobile description */}
          <div className="relative h-[175px] sm:h-[335px] lg:hidden block">
            <div className="absolute top-[15px] left-[-16px] sm:left-[-150px] w-[635px] sm:top-[130px] sm:w-[830px] md:w-[1030px] md:top-[75px] h-[415px] bg-[#202020] z-0" />
            <div className="absolute top-[-30px] sm:top-[80px] sm:left-[-150px] left-[-16px] w-[310px] sm:w-[600px] md:top-[25px] md:w-[685px] h-[50px] bg-[#202020] z-0" />
            <div className="relative top-[55px] sm:top-[190px] md:top-[155px] lg:hidden border mx-auto border-gray-200 w-[288px]  sm:w-[320px] md:w-[352px] h-[128px] bg-white p-[8px] mt-6 shadow-md">
              <p className="text-[16px] sm:text-[16px] md:text-[16px] sm:leading-[18px] md:leading-[19px] max-w-[272px] sm:max-w-[304px] md:max-w-[336px] text-[#202020]">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Hero image (desktop) */}
      <div className="absolute right-[-5%] 2xl:-top-5 hidden lg:top-[215px] lg:block w-[100%] xl:top-[170px] xl:right-0 lg:w-[60%] h-[835px] z-0 opacity-90">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Mobile hero image */}
      <div className="lg:hidden block absolute top-0 right-0 w-full z-0">
        <img
          className="w-full h-auto object-contain"
          src={mobImageSrc}
          alt={imageAlt}
        />
      </div>
    </section>
  );
};

export default HeroTechnology;
