"use client";
import { motion } from "framer-motion";
import PrimaryButton from "@/components/ui/primary-button";
import InfrastructureChart from "./infrastructure-chart";
import InfrastructureChartSmallScreen from "./infrastructure-chart-small-screen";

const InfrastructureJourney = () => {
  return (
    <section className="bg-foreground">
      <div className="container_fluid">
        <div className="py-4">
          <div className="overflow-hidden border border-[#404040]">
            <div className="flex flex-col items-start justify-between gap-8 px-4 py-6 md:px-6 lg:flex-row lg:gap-0">
              <motion.div
                initial={{ y: 16 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: false, amount: 0.6 }}
                className="space-y-4"
              >
                <h3 className="max-w-[680px] font-britti-sans text-[32px] font-normal leading-[30px] tracking-[-2%] text-background lg:text-[56px] lg:leading-[48px]">
                  Your partner in every step  of your infrastructure journey
                </h3>
                <p className="max-w-[552px] font-britti-sans text-sm font-normal leading-[17px] text-background md:text-base">
                  From your first steps building new computational pipelines to
                  optimizing existing AI models in the cloud, Tracer is your
                  partner for your shift to digital and AI.
                </p>
              </motion.div>
              <PrimaryButton title="See our Technology" />
            </div>
            <div>
              <div className="hidden md:block">
                <InfrastructureChart />
              </div>
              <div className="md:hidden">
                <InfrastructureChartSmallScreen />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfrastructureJourney;
