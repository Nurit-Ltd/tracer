"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";

const Personaldemo = () => {
  return (
    <section className="relative h-[495px] w-full bg-background">
      <div className="container_fluid relative">
        <p className="mt-[61px] font-['Chakra_Petch'] text-sm font-normal uppercase leading-[21px] text-foreground sm:text-base">
          get a personalized demo
        </p>

        <h2 className="mt-3 font-britti-sans text-[32px] font-normal leading-[0.85em] text-foreground sm:text-4xl lg:text-[56px]">
          Ready to see Tracer in action?
        </h2>

        <Button
          className="absolute left-1/2 top-[110px] flex h-12 w-[95%] -translate-x-1/2 cursor-pointer items-center justify-center rounded-md bg-grey-100 md:left-auto md:right-6 md:top-[30px] md:w-44 md:translate-x-0"
          onClick={() => window.open("mailto:contact@tracer.cloud")}
        >
          <span className="font-britti-sans text-sm text-foreground sm:text-base">
            Talk to an Expert
          </span>
        </Button>

        {/* Background section */}
        <div className="absolute left-0 top-[179px] h-[316px] w-full overflow-hidden bg-foreground">
          <div className="relative hidden h-full w-full md:block">
            <Image
              src="/images/technology/ready.webp"
              alt="Thermal visualization"
              width={1440}
              height={316}
              className="absolute left-[55%] h-full w-full -translate-x-1/2 object-cover"
            />

            {/* Noise overlays */}
            <Image
              src="/images/technology/noise.webp"
              alt="Noise overlay"
              width={1440}
              height={316}
              className="absolute left-0 top-0 h-full w-full object-cover"
            />

            {/* White overlay */}
            <div className="absolute right-0 top-0 h-[54px] w-1/3 bg-background"></div>
          </div>
          <Image
            src="/images/technology/readymob.webp"
            alt="Thermal visualization"
            width={667}
            height={397}
            className="absolute left-0 block h-full w-full object-cover md:hidden"
          />
        </div>
      </div>
    </section>
  );
};

export default Personaldemo;
