"use client";
import PrimaryButton from "@/components/ui/primary-button";
import Image from "next/image";
import InsightsCard from "./insights-card";
import { motion } from "framer-motion";

const PlatformInsightsForAll = () => {
  return (
    <section className="bg-foreground">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden">
        <div className="relative z-30 max-w-[685px] space-y-8 pl-4 pr-4 pt-[120px] md:space-y-10 lg:pl-6 xl:pt-[56px]">
          <div className="space-y-4 md:space-y-2">
            <h4 className="max-w-[685px] font-britti-sans text-[32px] font-normal leading-[30px] tracking-[-2%] text-background md:text-[40px] md:leading-[38px]">
              One platform from monitoring to insights, for scientists to
              executives
            </h4>
            <p className="max-w-[550px] font-britti-sans text-sm font-normal leading-[17px] text-background md:text-base">
              The Tracer Platform empowers teams across Data Science,
              Engineering, DevOps, and Machine Learning to monitor and optimize
              everything they build and run in the cloud.
            </p>
          </div>

          <PrimaryButton title="Talk to an Expert" />
        </div>
        <InsightsCard />

        <motion.div
          initial={{ y: 87 }}
          whileInView={{ y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.1 }}
          className="absolute right-[-100px] top-[-60px] sm:right-[-130px] sm:top-[-120px] md:right-[-300px] lg:right-[-250px] xl:right-0"
        >
          <Image
            src="/images/platform/insights-bg.svg"
            alt="insight"
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: "auto", height: "auto" }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default PlatformInsightsForAll;
