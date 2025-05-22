"use client";
import ImplementationCard from "./implementation-card";
import { motion } from "framer-motion";

const OurImplementation = () => {
  return (
    <section className="relative">
      <div className="mx-auto max-w-[1440px]">
        <div className="h-[640px] w-full bg-[url('/images/platform/line-bg-two.svg')] bg-cover bg-no-repeat md:h-[880px]">
          <motion.div
            initial={{ width: "27%" }}
            whileInView={{ width: "32%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.6 }}
            className="absolute left-0 top-0 h-[45px] w-[32%] bg-foreground md:h-[54px]"
          ></motion.div>
          <div className="px-4 pt-[108px]">
            <motion.div
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.6 }}
              className="flex flex-col justify-between gap-4 xl:flex-row xl:items-end"
            >
              <h2 className="max-w-[835px] font-britti-sans text-[40px] font-normal leading-[32px] tracking-[-0.04em] text-foreground md:text-[50px] md:leading-[50px] xl:text-[96px] xl:leading-[80px]">
                Our Implementation takes 1 line of code
              </h2>
              <div className="space-y-2">
                <p className="max-w-[453px] font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base">
                  Tracer connects through 1 line of code straight with your
                  kernel-level system. It works instantly once copied into your
                  Docker file or outside the file.
                </p>
                <p className="max-w-[440px] font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base">
                  Our integration platform enables real-time sharing of DevOps
                  findings across all your systems, apps, and services, to
                  fasten AI adoption and to enable a new dawn of science.
                </p>
              </div>
            </motion.div>
            <ImplementationCard />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurImplementation;
