"use client";

import { defaultLayersData } from "@/data/layersData";
import Image from "next/image";
import React from "react";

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
    <section className="bg-foreground py-16 text-background">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <p className="mb-10 font-chakra-petch text-sm uppercase sm:text-base">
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
          <div className="flex flex-col gap-[160px] lg:gap-[70px] xl:gap-[240px]">
            {data.map((layer) => (
              <div key={layer.id}>
                <p className="mb-3 font-chakra-petch text-sm uppercase sm:text-base">
                  Layer {layer.id}
                </p>
                <h3 className="mb-4 font-britti-sans text-3xl font-normal sm:text-4xl lg:text-5xl">
                  {layer.title}
                </h3>
                <p className="mb-6 max-w-xl text-[16px] font-normal sm:text-lg">
                  {layer.description}
                </p>
                <div className="border-grey-300 relative max-w-lg border p-4">
                  <p className="text-sm sm:text-base">{layer.additionalInfo}</p>
                  <div className="absolute -bottom-5 right-0 h-5 w-[70%] bg-background"></div>
                  <div className="absolute -bottom-2 left-0 h-2 w-full bg-background"></div>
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
