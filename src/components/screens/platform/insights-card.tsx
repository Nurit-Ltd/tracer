"use client";
import { insightsData } from "@/data/insightItem";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const InsightsCard = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Set initially
    handleResize();

    // Listen for resize
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Custom Y offsets for larger screens
  const animatedOffsets: Record<number, number> = {
    0: 0,
    1: 300,
    2: 550,
  };

  // Custom X offsets for smaller screens
  const animatedOffsetsMobile: Record<number, number> = {
    0: -90,
    1: 90,
    2: -90,
  };

  return (
    <div className="relative z-30 mt-4 grid grid-cols-1 md:mt-12 md:grid-cols-3">
      {insightsData.map((item, index) => {
        const MotionDiv = motion.div;

        const shouldAnimate = isMobile || animatedOffsets.hasOwnProperty(index);

        const animationProps = shouldAnimate
          ? {
              initial: isMobile
                ? { x: `${animatedOffsetsMobile[index]}%` }
                : { y: animatedOffsets[index] },
              whileInView: isMobile ? { x: 0 } : { y: 0 },
              transition: { duration: 0.9, ease: "easeOut" },
              viewport: { once: false, amount: 0.01 },
            }
          : {};

        const Wrapper = shouldAnimate ? MotionDiv : "div";

        return (
          <Wrapper
            key={item.id}
            className={`border-0 bg-background`}
            {...animationProps}
          >
            <div className="h-full space-y-3 overflow-hidden border border-grey-100 p-4 md:p-3">
              <div className="h-[211px] w-full bg-foreground lg:h-[287px]"></div>
              <div className="space-y-12 lg:space-y-20">
                <div className="flex items-center justify-between">
                  <span className="font-chakra-petch text-sm font-normal tracking-[-1%]">
                    {item.range}
                  </span>
                  <span className="font-chakra-petch text-sm font-normal uppercase tracking-[-1%]">
                    {item.title}
                  </span>
                </div>
                <div className="space-y-2">
                  <h5 className="font-britti-sans text-[24px] font-normal leading-[22px] tracking-[-1%] text-foreground lg:text-[32px] lg:leading-[30px]">
                    {item.heading}
                  </h5>
                  <p className="font-britti-sans text-sm font-normal leading-[17px] text-foreground lg:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
};

export default InsightsCard;
