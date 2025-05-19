"use client";
import { useEffect, useState } from "react";
import { implementationData } from "@/data/implementationItemData";
import Image from "next/image";
import { motion } from "framer-motion";

const ImplementationCard = () => {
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
    5: 24,
    7: 24,
    8: 48,
    11: 72,
  };

  return (
    <div>
      <motion.div
        initial={{ y: 16 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.6 }}
        className="grid grid-cols-3 pt-6 md:grid-cols-6 md:gap-6 md:pt-20"
      >
        {implementationData.map((item, index) => {
          const MotionDiv = motion.div;

          // Determine if animation should be applied
          const shouldAnimate =
            isMobile || animatedOffsets.hasOwnProperty(index);

          const animationProps = shouldAnimate
            ? {
                initial: { y: isMobile ? 16 : animatedOffsets[index] },
                whileInView: { y: 0 },
                transition: { duration: 0.6, ease: "easeOut" },
                viewport: { once: false, amount: 0.6 },
              }
            : {};

          const Wrapper = shouldAnimate ? MotionDiv : "div";

          return (
            <Wrapper
              key={index}
              className={`${
                item
                  ? "flex h-[97px] items-center justify-center border border-grey-100 bg-background p-4 md:h-[140px] xl:h-[215px]"
                  : "hidden md:block"
              }`}
              {...animationProps}
            >
              {item && (
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  className="object-contain"
                  style={{
                    width: `${item.mdWidth}px`,
                    height: `${item.mdHeight}px`,
                  }}
                  priority
                />
              )}
            </Wrapper>
          );
        })}
      </motion.div>
    </div>
  );
};

export default ImplementationCard;
