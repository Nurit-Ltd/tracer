"use client";
import { scienceCardData } from "@/data/scienceCardData";
import { motion } from "framer-motion";
import Image from "next/image";

const ScienceAiDawn = () => {
  return (
    <section>
      <div className="container_fluid">
        <div className="h-[800px] w-full bg-[url('/images/platform/line-bg-one.svg')] bg-cover bg-no-repeat lg:h-[550px] xl:h-[520px]">
          <div className="pt-10 lg:pt-[70px]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.6 }}
            >
              <h4 className="max-w-[453px] font-britti-sans text-[32px] font-normal leading-[30px] tracking-[-2%] text-foreground lg:text-[40px] lg:leading-[38px]">
                The dawn of AI in science requires a new approach
              </h4>
            </motion.div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-[50px] lg:grid-cols-3">
              {scienceCardData.map((card, index) => {
                const MotionDiv = motion.div;

                const animations =
                  index === 1
                    ? {
                        initial: { opacity: 0, y: 30 },
                        whileInView: { opacity: 1, y: 0 },
                        transition: { duration: 0.9, ease: "easeOut" },
                        viewport: { once: false, amount: 0.6 },
                      }
                    : index === 2
                      ? {
                          initial: { opacity: 0, y: 60 },
                          whileInView: { opacity: 1, y: 0 },
                          transition: { duration: 0.9, ease: "easeOut" },
                          viewport: { once: false, amount: 0.6 },
                        }
                      : {};

                const CardWrapper =
                  index === 1 || index === 2 ? MotionDiv : "div";

                return (
                  <CardWrapper
                    key={index}
                    {...animations}
                    className="flex flex-col justify-between space-y-8 border border-[#E8E8E8] bg-[#FCFCFC] p-4 lg:space-y-12"
                  >
                    <Image
                      src={card.icon}
                      alt={card.alt}
                      width={40}
                      height={40}
                      className="object-contain md:h-[56px] md:w-[56px]"
                      priority
                    />
                    <div className="space-y-2">
                      <h4 className="font-britti-sans text-[24px] font-normal leading-[22px] tracking-[-2%] text-foreground lg:text-[40px] lg:leading-[38px]">
                        {card.title}
                      </h4>
                      <p className="font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base">
                        {card.description}
                      </p>
                    </div>
                  </CardWrapper>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScienceAiDawn;
