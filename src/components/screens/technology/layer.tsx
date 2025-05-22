"use client";

import { defaultLayersData } from "@/data/layersData";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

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
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("down");
  const lastScrollY = useRef(0);
  const triggerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024); // lg breakpoint
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollDirection(currentScrollY > lastScrollY.current ? "down" : "up");
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isLargeScreen) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setVisibleIndex(index);
          }
        });
      },
      { threshold: 0.6 }
    );

    triggerRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      triggerRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [isLargeScreen]);

  if (!data || !Array.isArray(data)) {
    console.error("layersData is missing or invalid.");
    return null;
  }

  return (
    <section className="bg-foreground py-16 text-background">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <p className="mb-10 font-chakra-petch text-sm uppercase sm:text-base">
          _Four layers to make this happen
        </p>

        <div className="relative grid grid-cols-1 lg:grid-cols-2 lg:gap-20">
          {/* Left side image & trigger zones */}
          <div className="relative hidden lg:block">
            <Image
              src="/images/technology/layerline.svg"
              alt="Layer diagram"
              className="object-contain"
              width={1440}
              height={316}
              priority
            />
            <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-between">
              {data.map((_, index) => (
                <div
                  key={index}
                  ref={(el) => {
                    triggerRefs.current[index] = el;
                  }}
                  data-index={index}
                  className="h-[25vh]"
                />
              ))}
            </div>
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

          {/* Right side content */}
          <div className="flex flex-col gap-[160px] lg:gap-[70px] xl:gap-[240px]">
            {isLargeScreen ? (
              <div className="lg:sticky lg:top-[80px] min-h-[300px]">
                <div
                  key={visibleIndex}
                  className={`${
                    scrollDirection === "down"
                      ? "animate-layer-up"
                      : "animate-layer-down"
                  }`}
                >
                  <LayerDetail item={data[visibleIndex]} />
                </div>
              </div>
            ) : (
              data.map((layer) => <LayerDetail key={layer.id} item={layer} />)
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const LayerDetail: React.FC<{ item: LayerItem }> = ({ item }) => (
  <div>
    <p className="mb-3 font-chakra-petch text-sm uppercase sm:text-base">
      Layer {item.id}
    </p>
    <h3 className="mb-4 font-britti-sans text-3xl font-normal sm:text-4xl lg:text-5xl">
      {item.title}
    </h3>
    <p className="mb-6 max-w-xl text-[16px] font-normal sm:text-lg">
      {item.description}
    </p>
    <div className="border-grey-300 relative max-w-lg border p-4">
      <p className="text-sm sm:text-base">{item.additionalInfo}</p>
      <div className="absolute -bottom-5 right-0 h-5 w-[70%] bg-background"></div>
      <div className="absolute -bottom-2 left-0 h-2 w-full bg-background"></div>
    </div>
  </div>
);

export default Layer;
