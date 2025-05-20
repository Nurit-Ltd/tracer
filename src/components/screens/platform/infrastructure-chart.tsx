"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const InfrastructureChart = () => {
  return (
    <div className="pt-28">
      <motion.div
        initial={{ y: 24 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.6 }}
        className="flex h-[290px] w-full border-t border-[#404040] lg:h-[300px] xl:h-[360px]"
      >
        <div className="h-[255px] w-[17%] border-b border-[#404040] pl-7 xl:h-[290px]">
          <div className="relative h-[255px] border-b border-l border-[#404040] xl:h-[290px]">
            <div className="absolute bottom-[-12px] left-[-12px] h-6 w-6 rounded bg-[#22CEDD]"></div>

            <div className="absolute left-5 top-5 translate-x-[-40px] lg:translate-x-[-30px]">
              <div className="inline-flex items-center justify-center">
                <div className="transition-all duration-700 ease-in-out">
                  <Image
                    src="/images/platform/left-brackets.svg"
                    alt="left-brackets"
                    width={34}
                    height={34}
                    className="h-[34px] w-auto object-contain"
                  />
                </div>

                <motion.span
                  initial={{
                    width: "0px",
                    scale: 0,
                    opacity: 0,
                    transformOrigin: "center",
                  }}
                  whileInView={{ width: "100%", scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  viewport={{ once: false, amount: 0.001 }}
                  className="!overflow-hidden whitespace-nowrap ease-out"
                >
                  <p className="font-britti-sans text-xs font-normal text-background xl:text-base">
                    Gain visibility
                  </p>
                </motion.span>

                <div className="transition-all duration-700 ease-in-out">
                  <Image
                    src="/images/platform/right-brackets.svg"
                    alt="right-brackets"
                    width={34}
                    height={34}
                    className="h-[34px] w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[20%]">
          <div className="relative h-[255px] border-b border-l border-[#404040] xl:h-[290px]">
            <div className="absolute bottom-[-12px] left-[-12px] z-30 h-6 w-6 rounded bg-[#22CEDD]"></div>
            <div className="absolute left-5 top-5 translate-x-[-50px] lg:translate-x-[-30px]">
              <div className="inline-flex items-center justify-center">
                <div className="transition-all duration-700 ease-in-out">
                  <Image
                    src="/images/platform/left-brackets.svg"
                    alt="left-brackets"
                    width={34}
                    height={34}
                    className="h-[34px] w-auto object-contain"
                  />
                </div>

                <motion.span
                  initial={{
                    width: "0px",
                    scale: 0,
                    opacity: 0,
                    transformOrigin: "center",
                  }}
                  whileInView={{ width: "100%", scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  viewport={{ once: false, amount: 0.001 }}
                  className="!overflow-hidden whitespace-nowrap ease-out"
                >
                  <p className="font-britti-sans text-xs font-normal text-background xl:text-base">
                    Review existing pipelines
                  </p>
                </motion.span>

                <div className="transition-all duration-700 ease-in-out">
                  <Image
                    src="/images/platform/right-brackets.svg"
                    alt="right-brackets"
                    width={34}
                    height={34}
                    className="h-[34px] w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-[30%]">
          <div className="relative h-[255px] border-l border-[#404040] xl:h-[290px]">
            <div className="absolute bottom-[-12px] left-[-12px] z-30 h-6 w-6 rounded bg-[#22CEDD]"></div>
            <div className="absolute left-5 top-5 translate-x-[-55px] lg:translate-x-[-30px]">
              <div className="inline-flex items-center justify-center">
                <div className="transition-all duration-700 ease-in-out">
                  <Image
                    src="/images/platform/left-brackets.svg"
                    alt="left-brackets"
                    width={34}
                    height={34}
                    className="h-[34px] w-auto object-contain"
                  />
                </div>

                <motion.span
                  initial={{
                    width: "0px",
                    scale: 0,
                    opacity: 0,
                    transformOrigin: "center",
                  }}
                  whileInView={{ width: "100%", scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  viewport={{ once: false, amount: 0.001 }}
                  className="!overflow-hidden whitespace-nowrap ease-out"
                >
                  <p className="font-britti-sans text-xs font-normal text-background xl:text-base">
                    Develop new analyses
                  </p>
                </motion.span>

                <div className="transition-all duration-700 ease-in-out">
                  <Image
                    src="/images/platform/right-brackets.svg"
                    alt="right-brackets"
                    width={34}
                    height={34}
                    className="h-[34px] w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0">
            <Image
              src={"/images/platform/line-sp-wave-1.svg"}
              alt="line-sp-wave-1"
              width={447}
              height={384}
            />
          </div>
        </div>
        <div className="relative w-[30%]">
          <div className="relative h-[255px] border-l border-[#404040] xl:h-[290px]">
            <div className="absolute bottom-[-12px] left-[-12px] z-30 h-6 w-6 rounded bg-[#22CEDD]"></div>
            <div className="absolute left-5 top-5 translate-x-[-95%] lg:translate-x-[-70%] xl:translate-x-[-48%]">
              <div className="inline-flex items-center justify-center">
                <div className="transition-all duration-700 ease-in-out">
                  <Image
                    src="/images/platform/left-brackets.svg"
                    alt="left-brackets"
                    width={34}
                    height={34}
                    className="h-[34px] w-auto object-contain"
                  />
                </div>

                <motion.span
                  initial={{
                    width: "0px",
                    scale: 0,
                    opacity: 0,
                    transformOrigin: "center",
                  }}
                  whileInView={{ width: "100%", scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  viewport={{ once: false, amount: 0.001 }}
                  className="!overflow-hidden whitespace-nowrap ease-out"
                >
                  <p className="font-britti-sans text-xs font-normal text-background xl:text-base">
                    Recognise bottlenecks
                  </p>
                </motion.span>

                <div className="transition-all duration-700 ease-in-out">
                  <Image
                    src="/images/platform/right-brackets.svg"
                    alt="right-brackets"
                    width={34}
                    height={34}
                    className="h-[34px] w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0">
            <Image
              src={"/images/platform/line-sp-wave-2.svg"}
              alt="line-sp-wave-1"
              width={447}
              height={384}
            />
          </div>
        </div>
        <div className="w-[3%]">
          <div className="relative h-[255px] border-b border-l border-[#404040] xl:h-[290px]">
            <div className="absolute bottom-[-12px] left-[-12px] z-30 h-6 w-6 rounded bg-[#22CEDD]"></div>
            <div className="absolute right-0 top-5 lg:right-7 xl:right-10">
              <div className="inline-flex items-center justify-center">
                <div className="transition-all duration-700 ease-in-out">
                  <Image
                    src="/images/platform/left-brackets.svg"
                    alt="left-brackets"
                    width={34}
                    height={34}
                    className="h-[34px] w-auto object-contain"
                  />
                </div>

                <motion.span
                  initial={{
                    width: "0px",
                    scale: 0,
                    opacity: 0,
                    transformOrigin: "center",
                  }}
                  whileInView={{ width: "100%", scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  viewport={{ once: false, amount: 0.001 }}
                  className="!overflow-hidden whitespace-nowrap pr-5 ease-out"
                >
                  <p className="font-britti-sans text-xs font-normal text-background xl:text-base">
                    Optimize for speed, costs, and quality
                  </p>
                </motion.span>

                <div className="transition-all duration-700 ease-in-out">
                  <Image
                    src="/images/platform/right-brackets.svg"
                    alt="right-brackets"
                    width={34}
                    height={34}
                    className="h-[34px] w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default InfrastructureChart;
