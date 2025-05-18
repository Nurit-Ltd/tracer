"use client";

import { unifiedCardDataLg } from "@/data/unifiedPlatformData";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

const UnifiedPlatformCardLg = () => {
  const [visibleTrigger, setVisibleTrigger] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      setVisibleTrigger((prev) => prev + 1);
    }
  }, [inView]);

  return (
    <div className="relative" ref={ref}>
      {/* Background Image */}
      <div className="pt-[280px]">
        <div className="relative z-10 hidden w-full md:h-[320px] lg:block xl:h-[400px]">
          <Image
            src="/images/unified-bg-bottom.png"
            alt="unified-bg-bottom"
            fill
            className="xl:object-center"
            priority
          />
        </div>
      </div>

      {/* Cards */}
      {unifiedCardDataLg.map((card, i) => {
        if (i === 0) {
          // First card: always visible, no animation
          return (
            <div key={card.id} className={card.containerStyle}>
              <div className="relative h-fit max-w-[280px] space-y-6 border-l border-[#E8E8E8] pl-3 md:pl-4 xl:max-w-[330px]">
                <span className="font-chakra-petch text-sm uppercase text-foreground md:text-base">
                  {card.tag}
                </span>
                <div className="space-y-2">
                  <p className="font-britti-sans text-base text-foreground md:text-2xl">
                    {card.title}
                  </p>
                  <p className="font-britti-sans text-sm text-foreground md:text-base">
                    {card.description}
                  </p>
                </div>
                <div className={card.lineImageStyle}>
                  <Image
                    src={card.lineImage}
                    alt={card.id}
                    width={323}
                    height={104}
                  />
                </div>
              </div>
            </div>
          );
        }

        // Cards 2 and 3 with animation
        return (
          <motion.div
            key={`${card.id}-${visibleTrigger}`}
            className={card.containerStyle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 + (i - 1) * 0.5 }}
          >
            <div className="relative h-fit max-w-[280px] space-y-6 border-l border-[#E8E8E8] pl-3 md:pl-4 xl:max-w-[330px]">
              <span className="font-chakra-petch text-sm uppercase text-foreground md:text-base">
                {card.tag}
              </span>
              <div className="space-y-2">
                <p className="font-britti-sans text-base text-foreground md:text-2xl">
                  {card.title}
                </p>
                <p className="font-britti-sans text-sm text-foreground md:text-base">
                  {card.description}
                </p>
              </div>
              <div className={card.lineImageStyle}>
                <Image
                  src={card.lineImage}
                  alt={card.id}
                  width={323}
                  height={104}
                />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default UnifiedPlatformCardLg;
