"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";

const Personaldemo = () => {
  return (
    <section className="relative h-[495px] w-full bg-[#fbfbfb]">
      <div className="relative mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <p className="mt-[61px] font-['Chakra_Petch'] text-sm leading-[21px] font-normal text-[#202020] uppercase sm:text-base">
          get a personalized demo
        </p>

        <h2 className="font-britti-sans mt-3 max-w-2xl text-3xl leading-tight font-normal text-[#202020] sm:text-4xl lg:text-5xl">
          Ready to see Tracer in action?
        </h2>

        <Button
          className="absolute cursor-pointer md:top-[20px] top-[110px] right-0 md:right-0 flex h-12 w-full  md:w-44 items-center justify-center rounded-md bg-[#e7e7e7]  "
          onClick={() => window.open("mailto:contact@tracer.cloud")}
        >
          <span className="font-britti-sans  text-sm text-[#202020] sm:text-base">
            Talk to an Expert
          </span>
        </Button>

        {/* Background section */}
        <div className="absolute top-[179px] left-0 h-[316px] w-full overflow-hidden bg-[#202020]">
          <div className="relative hidden md:block h-full w-full">
            <Image
              src="/images/technology/ready.svg"
              alt="Thermal visualization"
              width={1440}
              height={316}
              className="absolute left-[55%] h-full w-full -translate-x-1/2 object-cover"
            />

            

            {/* Noise overlays */}
            <Image
            src="/images/technology/noise.svg"
            alt="Noise overlay"
            width={1440}
            height={316}
            className="absolute top-0 left-0 h-full w-full object-cover"
            />

            {/* White overlay */}
            <div className="absolute top-0 right-0 h-[54px] w-1/3 bg-[#fbfbfb]"></div>
          </div>
          <Image src="/images/technology/readymob.svg" alt="Thermal visualization" width={667} height={397} className="absolute left-0 h-full w-full object-cover block md:hidden" />
          <div className="absolute top-0 right-0 h-[54px] w-1/3 bg-[#fbfbfb]"></div>
        </div>
      </div>
    </section>
  );
};

export default Personaldemo;
