"use client";

import { pipelineAnalyticsData } from "@/data/pipelineAnalyticsData";
import { motion } from "framer-motion";
import Image from "next/image";

const PipelineAnalyticsCard = () => {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 md:gap-y-10 lg:grid-cols-3">
      {pipelineAnalyticsData.map((item, index) => {
        if (!item) {
          return <div key={index} className="hidden lg:block" />;
        }
        const motionProps =
          index !== 0
            ? {
                initial: {
                  opacity: 0,
                  y: 30 + index * 10,
                  backgroundColor: "#FCFCFC",
                  borderColor: "#E8E8E8",
                },
                whileInView: { opacity: 1, y: 0 },
                transition: { duration: 0.6, ease: "easeOut" },
                viewport: { once: false, amount: 0.6 },
              }
            : null;

        const CardContent = (
          <div className="flex h-full flex-col justify-between space-y-8 border border-[#E8E8E8] bg-[#FCFCFC] p-4 md:space-y-12">
            <Image
              src={item.icon}
              alt={item.alt}
              width={40}
              height={40}
              className="object-contain md:h-[56px] md:w-[56px]"
              priority
            />
            <div className="space-y-2">
              <h5 className="font-britti-sans text-[24px] font-normal leading-[22px] tracking-[-1%] text-foreground md:text-[32px] md:leading-[30px]">
                {item.title}
              </h5>
              <p className="font-britti-sans text-sm font-normal leading-4 text-foreground md:text-base md:leading-[17px]">
                {item.description}
              </p>
            </div>
          </div>
        );

        return motionProps ? (
          <motion.div key={index} {...motionProps} className="h-full">
            {CardContent}
          </motion.div>
        ) : (
          <div key={index} className="h-full">
            {CardContent}
          </div>
        );
      })}
    </div>
  );
};

export default PipelineAnalyticsCard;
