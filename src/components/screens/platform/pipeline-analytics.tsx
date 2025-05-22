"use client";
import { motion } from "framer-motion";

import Image from "next/image";
import PipelineAnalyticsCard from "./pipeline-analytics-card";

const PipelineAnalytics = () => {
  return (
    <section className="border-t border-[#E8E8E8]">
      <div className="mx-auto max-w-[1440px]">
        <div className="px-4 pt-[56px] md:pt-[127px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.6 }}
          >
            <h2 className="font-britti-sans text-[40px] font-normal leading-[32px] tracking-[-4%] text-foreground lg:text-[96px] lg:leading-[80px]">
              Gain full visibility into pipeline performance, cost, usage and
              <br className="hidden md:block" />
              turn insights into better decisions.
            </h2>
          </motion.div>

          <div className="relative z-30 mt-8 md:mt-[-6px] lg:mt-[-10px] xl:mt-[-32px]">
            <PipelineAnalyticsCard />
          </div>
        </div>
        <div className="flex items-end justify-between">
          <Image
            src="/images/platform/pipeline-bottom.png"
            alt="pipe-bottom"
            width={600}
            height={550}
            className="h-[250px] w-[200px] sm:h-[400px] sm:w-[400px] lg:h-[550px] lg:w-[600px]"
          />
          <div className="flex w-full flex-col items-end">
            <motion.div
              className="h-[45px] bg-foreground lg:h-[54px]"
              initial={{ width: "90%" }}
              whileInView={{ width: "55%" }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{ width: "90%" }}
            ></motion.div>
            <motion.div
              className="h-[55px] bg-foreground lg:h-[103px]"
              initial={{ width: "95%" }}
              whileInView={{ width: "65%" }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{ width: "95%" }}
            ></motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PipelineAnalytics;
