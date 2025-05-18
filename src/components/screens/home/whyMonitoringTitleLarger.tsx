"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const WhyMonitoringTitleLarger = () => {
  return (
    <motion.div
      initial={{ y: 8 }}
      whileInView={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.6 }}
      className="hidden md:block"
    >
      <span>Why Monitoring</span>
      <span className="absolute left-[24%] top-[calc(100%+12px)]">
        as the Solution?
        <div className="flex items-center justify-between text-base leading-none tracking-normal md:text-lg md:tracking-[-0.01em] lg:text-2xl">
          <span className="flex items-center gap-1">
            Because you can&apos;t
            <Image
              src={"/images/gear-icon.svg"}
              alt="Gear icon"
              width={24}
              height={24}
            />
            fix
          </span>
          <span className="relative px-1">
            what you can&apos;t see
            <span className="absolute inset-0 left-0 top-0 bg-background/10 backdrop-blur-[2px]"></span>
            <motion.span
              initial={{ opacity: 1 }}
              whileInView={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.6 }}
              className="absolute inset-0 bg-foreground"
            ></motion.span>
          </span>
        </div>
      </span>
    </motion.div>
  );
};
export default WhyMonitoringTitleLarger;
