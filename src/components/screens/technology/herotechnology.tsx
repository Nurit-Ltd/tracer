"use client";

import { heroTechnologyData } from "@/data/heroTechnologyData";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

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
   <motion.div
        initial={{ y: 20 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.6 }}
      >
         <section
      className={`relative overflow-hidden pb-12 pt-[150px] md:pt-[275px] lg:pt-[150px] ${className}`}
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      
        <div className="container_fluid relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full xl:max-w-6xl">
            <h1 className="mb-10 max-w-full break-words pt-[55px] font-britti-sans text-[48px] font-normal leading-[1.05] text-foreground [hyphens:manual] sm:pt-[40px] sm:text-[56px] md:text-[72px] md:leading-[0.85em] lg:pt-0 lg:text-[69px] xl:text-[85px]">
              {heading}
            </h1>

            {/* Desktop text box and blocks */}
            <div className="relative hidden lg:block">
              <div className="absolute left-0 top-[-90px] z-0 h-[415px] bg-foreground lg:w-[325px] xl:w-[393px]" />
              <div className="absolute left-0 top-[-170px] z-0 h-[82px] bg-foreground lg:w-[255px] xl:w-[309px]" />
              <div className="relative z-10 mt-[185px] w-[390px] max-w-full border border-grey-100 bg-background p-[8px] lg:ml-[245px] xl:ml-[300px]">
                <p className="font-britti-sans text-base font-normal leading-[17px] text-foreground">
                  {description}
                </p>
              </div>
            </div>

            {/* Mobile version */}
            <div className="relative block h-[175px] sm:h-[335px] lg:hidden">
              <div className="absolute left-1/2 top-[15px] z-10 h-[415px] w-screen -translate-x-1/2 bg-foreground sm:top-[130px] md:top-[75px]" />
              <div className="absolute left-[-16px] top-[-30px] z-0 h-[50px] w-3/4 bg-foreground sm:left-[-150px] sm:top-[80px] sm:w-[600px] md:top-[25px] md:w-[685px]" />
              <div className="relative top-[55px] mx-auto mt-6 h-[128px] w-[288px] border border-grey-100 bg-background p-[8px] sm:top-[190px] sm:w-[320px] md:top-[155px] md:w-[352px] lg:hidden">
                <p className="max-w-[272px] text-[16px] text-foreground sm:max-w-[304px] sm:text-[16px] sm:leading-[18px] md:max-w-[336px] md:text-[16px] md:leading-[19px]">
                  {description}
                </p>
              </div>
            </div>
          </div>
        </div>
      

      {/* Desktop Image */}
      <motion.div
        initial={{ opacity: 1, x: 300, y: 0, scale: 1 }}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute right-[-5%] z-0 hidden aspect-[4/3] lg:top-[215px] lg:block lg:w-[60%] xl:right-0 xl:top-[170px] 2xl:-top-5 min-[2560px]:top-[-15%]"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-contain"
          sizes="(min-width: 1024px) 60vw, 100vw"
          priority
        />
      </motion.div>

      {/* Mobile Image */}
      <motion.div
        initial={{ opacity: 0, x: 100, y: 0, scale: 1 }}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1 }}
        className="pointer-events-none absolute inset-0 z-0 block w-full overflow-hidden lg:hidden"
      >
        <Image
          src={mobImageSrc}
          alt={imageAlt}
          width={1000}
          height={600}
          className="h-auto w-full object-cover"
          priority // improves loading on mobile
        />
      </motion.div>
    </section>
      </motion.div>
  );
};

export default HeroTechnology;
