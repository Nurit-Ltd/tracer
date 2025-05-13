"use client";

import Image from "next/image";
import React from "react";
import { defaultLayersData } from "@/components/data/layersData"; // Make sure this is defined and exported

interface LayerItem {
  id: string;
  title: string;
  description: string;
  additionalInfo: string;
}

interface LayerProps {
  layersData?: LayerItem[];
}

const Layer: React.FC<LayerProps> = ({ layersData }) => {
  const data = layersData ?? defaultLayersData;

  if (!data || !Array.isArray(data)) {
    console.error("layersData is missing or invalid.");
    return null; // or fallback UI
  }

  return (
    <section className="bg-[#202020] py-16 text-white">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <p className="font-chakra-petch mb-10 text-sm uppercase sm:text-base">
          _Four layers to make this happen
        </p>

        <div className="relative grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Desktop image */}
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

          {/* Mobile image */}
          <div className="relative mb-12 block lg:hidden">
            <Image
              width={1440}
              height={316}
              src="/images/technology/moblayerline.svg"
              alt="Layer diagram"
              className="h-auto w-full object-contain"
            />
          </div>

          {/* Layer details */}
          <div className="flex flex-col gap-[160px] lg:gap-15 xl:gap-65 2xl:gap-70">
            {data.map((layer) => (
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
