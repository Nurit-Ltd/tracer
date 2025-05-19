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
          <div className="flex flex-col items-end">
            <div className="h-[45px] w-[90px] bg-foreground sm:w-[112px] md:w-[290px] lg:h-[54px] xl:w-[458px]"></div>
            <div className="h-[55px] w-[110px] bg-foreground sm:w-[133px] md:w-[330px] lg:h-[103px] xl:w-[529px]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PipelineAnalytics;
