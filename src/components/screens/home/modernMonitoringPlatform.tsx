"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  SquareBracketLeft,
  SquareBracketRight,
} from "@/components/shared/svgs";

const ModernMonitoringPlatform = () => {
  const images = [
    "/images/home/car.png",
    "/images/home/cell.png",
    "/images/home/rob.png",
  ];

  const [animationState, setAnimationState] = useState("brackets"); // 'brackets', 'images', 'shrink', 'text', 'reset'
  const [animationCycle, setAnimationCycle] = useState(0);

  useEffect(() => {
    // Create animation sequence with smoother transitions
    const bracketTimer = setTimeout(() => {
      setAnimationState("images");
    }, 1000);

    const imageTimer = setTimeout(() => {
      setAnimationState("shrink");
    }, 2500);

    const shrinkTimer = setTimeout(() => {
      setAnimationState("text");
    }, 3500);

    const textTimer = setTimeout(() => {
      setAnimationState("reset");
    }, 5000);

    const resetTimer = setTimeout(() => {
      setAnimationState("brackets");
      setAnimationCycle((prev) => prev + 1);
    }, 5500);

    return () => {
      clearTimeout(bracketTimer);
      clearTimeout(imageTimer);
      clearTimeout(shrinkTimer);
      clearTimeout(textTimer);
      clearTimeout(resetTimer);
    };
  }, [animationCycle]);

  return (
    <section className="sm:py[206px] flex items-center justify-center bg-foreground py-[150px]">
      <div className="container_fluid w-full text-background">
        <div className="flex items-center justify-center font-sans text-2xl">
          {/* Animation container with smoother transitions */}
          <div className="flex items-center justify-center">
            {/* Left bracket */}
            <span
              className={`pr-2 font-chakra-petch text-8xl font-extralight leading-none sm:text-3xl sm:font-normal ${animationState === "brackets" ? "animate-pulse duration-300" : ""}`}
            >
              {/* [ */}
              <SquareBracketLeft className="w-5 sm:w-1.5" />
            </span>

            {/* Content container - uses width transitions instead of absolute positioning */}
            <div
              className={`flex items-center justify-center gap-0 overflow-hidden transition-all duration-500 ease-in-out ${
                animationState === "brackets"
                  ? "w-0"
                  : animationState === "images"
                    ? "w-full"
                    : animationState === "shrink"
                      ? "w-0"
                      : animationState === "text"
                        ? "w-full"
                        : "w-0"
              }`}
            >
              {/* Images container with smooth fade transitions */}
              <div
                className={`flex overflow-hidden transition-all duration-500 ease-in-out ${animationState === "images" ? "w-full scale-100 gap-2 opacity-100" : "scale-85 w-0 gap-0 opacity-0"}`}
              >
                {images.map((src, index) => (
                  <div key={index} className="h-20 w-20">
                    <Image
                      src={src}
                      alt={`animated image ${index + 1}`}
                      width={120}
                      height={80}
                      unoptimized
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>

              {/* Text container with smooth fade transitions */}
              <div
                className={`flex items-center overflow-hidden text-center transition-all duration-500 ease-in-out ${animationState === "text" ? "w-full scale-100 opacity-100" : "w-0 scale-95 opacity-0"}`}
              >
                <span className="text-center font-chakra-petch text-sm uppercase leading-none tracking-[-0.01em] sm:whitespace-nowrap sm:text-base md:text-xl">
                  meet the{" "}
                  <span className="bg-modernMonitoringBg bg-clip-text text-transparent">
                    modern monitoring platform
                  </span>{" "}
                  for scientific enterprises
                </span>
              </div>
            </div>

            {/* Right bracket */}
            <span
              className={`pl-2 font-chakra-petch text-8xl font-extralight leading-none sm:text-3xl sm:font-normal ${animationState === "brackets" ? "animate-pulse duration-300" : ""}`}
            >
              {/* ] */}
              <SquareBracketRight className="w-5 sm:w-1.5" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModernMonitoringPlatform;
