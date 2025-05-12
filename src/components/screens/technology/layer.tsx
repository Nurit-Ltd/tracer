"use client";

import Image from "next/image";
import React from "react";

const Layer: React.FC = () => {
  const layers = [
    {
      id: "001",
      title: "Extraction Layer",
      description:
        "Linux-based connectors written in Rust extract information straight from the operating system OS. With the newest technologies such as eBPF, we ensure very low overhead at 2% while keeping extreme speed. OS-level connection ensures deeper visibility compared to application-connectors.",
      additionalInfo:
        "Unprecedented information gathering while bypassing terrible logging and incomplete information",
    },
    {
      id: "002",
      title: "Filter Layers",
      description:
        "Science-specific information about the tools, frameworks, and files are automatically recognised and extracted. The filter takes into account the deep technical and scientific information required for actionable insights compared to generic observability outputs",
      additionalInfo:
        "Filter focused on science-specific pipeline information, differing from other observability solutions",
    },
    {
      id: "003",
      title: "Transformation Layer",
      description:
        'Extracted and filtered information is transformed into Open Telemetry format, the latest standard for observability practices. Pioneering an approach called "synthetic log generation", Tracer creates logs where there was nothing before.',
      additionalInfo:
        "Synthetic log generation in OTel format for ultimate flexibility and understanding",
    },
    {
      id: "004",
      title: "Insights Layer",
      description:
        "We implement AI and other predictive technologies on top of the generated information for fast error resolution, cost reduction, and speed improvements. This layer consists of different applications on top of our data lake of pipeline information for all levels across the enterprise, for scientist, engineers and executives.",
      additionalInfo:
        "Information turned into insights for all layers of the organisation",
    },
  ];

  return (
    <section className="bg-[#202020] py-16 text-white">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <p className="font-chakra-petch mb-10 text-sm uppercase sm:text-base">
          _Four layers to make this happen
        </p>

        <div className="relative grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left Column – Vertical line image */}
          <div className="relative hidden lg:block">
            <Image
              src="/images/technology/layerline.svg"
              alt="Layer diagram"
              
              className="object-contain"
               width={1440}
              height={316}
             
              
              priority
            />
          </div>

          {/* Mobile image for smaller screens */}
          <div className="relative mb-12 block lg:hidden">
            <Image
              width={1440}
              height={316}
              
              src="/images/technology/moblayerline.svg"
              alt="Layer diagram"
              className="h-auto w-full object-contain"
            />
          </div>

          {/* Right Column – Layer details */}
          <div className="flex flex-col gap-[160px] lg:gap-15 2xl:gap-70">
            {layers.map((layer) => (
              <div key={layer.id}>
                <p className="font-chakra-petch mb-3 text-sm uppercase sm:text-base">
                  Layer {layer.id}
                </p>
                <h3 className="font-britti-sans mb-4 text-3xl font-normal sm:text-4xl lg:text-5xl">
                  {layer.title}
                </h3>
                <p className="mb-6 max-w-xl text-[16px] font-normal sm:text-lg">
                  {layer.description}
                </p>
                <div className="relative max-w-lg border border-[#3f3f3f] p-4">
                  <p className="text-sm sm:text-base">{layer.additionalInfo}</p>

                  {/* Decorative shapes (adjusted for responsiveness) */}
                  <div className="absolute right-0 -bottom-5 h-5 w-[70%] bg-white"></div>
                  <div className="absolute -bottom-2 left-0 h-2 w-full bg-white"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Layer;
