"use client";
import { useEffect, useState } from "react";
import { industryData } from "@/data/platIndustryData";
import Image from "next/image";
import { motion } from "framer-motion";

const IndustryInsightsMonitor = () => {
  const [heights, setHeights] = useState<Record<string, number>>({});

  useEffect(() => {
    const observers: ResizeObserver[] = [];

    industryData.forEach((item) => {
      const element = document.getElementById(`industry-card-${item.id}`);
      if (element) {
        const updateHeight = () => {
          setHeights((prev) => ({ ...prev, [item.id]: element.scrollHeight }));
        };

        updateHeight(); // initial

        const observer = new ResizeObserver(updateHeight);
        observer.observe(element);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <section className="border-b border-grey-100">
      <div className="container_fluid">
        <div className="h-auto w-full bg-[url('/images/platform/line-bg-two.svg')] bg-cover bg-center bg-no-repeat xl:h-[790px]">
          <div className="space-y-6 pb-10 pt-10 md:space-y-[18px] md:pb-12 md:pt-12 xl:pb-0">
            <div>
              <motion.h5
                initial={{ y: -32 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: false, amount: 0.6 }}
                className="text-start font-britti-sans text-xl font-normal leading-[20px] tracking-[-1%] text-foreground md:text-right md:text-[32px] md:leading-[30px]"
              >
                Monitoring insights for the world&apos;s most complex industries
              </motion.h5>
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-4 md:flex-row md:gap-2">
              {industryData.map((item) => (
                <div
                  key={item.id}
                  className={`w-full ${item.mdWidth} space-y-2`}
                >
                  <motion.div
                    id={`industry-card-${item.id}`}
                    initial={{ height: 0 }}
                    whileInView={{ height: heights[item.id] || 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    viewport={{ once: false, amount: 0.6 }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`h-[136px] w-full overflow-hidden sm:h-[220px] ${item.mdHeight}`}
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={288}
                        height={136}
                        className="w-full object-center md:object-contain"
                        priority
                      />
                    </div>
                  </motion.div>

                  <motion.h4
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: false, amount: 0.6 }}
                    className="font-britti-sans text-[24px] font-normal leading-[22px] tracking-[-2%] text-foreground md:text-lg xl:text-[40px] xl:leading-[38px]"
                  >
                    {item.title}
                  </motion.h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryInsightsMonitor;
