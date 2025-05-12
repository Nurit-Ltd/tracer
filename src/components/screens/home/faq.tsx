"use client";

import { faqData, FaqItem } from "@/data/faqData";
import Image from "next/image";
import { useState } from "react";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-foreground">
      <div className="container_fluid">
        <div className="py-8 text-white">
          {faqData.map((item: FaqItem, index: number) => (
            <div
              key={item.id}
              className={`cursor-pointer border-b border-[#404040] py-4 pr-6 ${
                index === 0 ? "border-t" : ""
              }`}
              onClick={() => toggleIndex(index)}
            >
              <div className="flex items-start justify-between gap-5">
                <div className="flex gap-[100px]">
                  <span className="font-chakra-petch text-base font-normal uppercase leading-[19px] tracking-[-1%] text-background">
                    {item.id}
                  </span>
                  <div className="hidden md:block">
                    <p className="font-britti-sans text-[24px] font-normal leading-[24px] tracking-[-1%] text-background">
                      {item.question}
                    </p>
                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        openIndex === index ? "mt-4 max-h-[500px]" : "max-h-0"
                      }`}
                    >
                      <p className="max-w-[763px] font-britti-sans text-base font-normal leading-[17px] text-background">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="pt-1">
                  {openIndex === index ? (
                    <Image
                      src={"/icons/down-arrow-faq.svg"}
                      alt="down-arrow"
                      width={24}
                      height={24}
                    />
                  ) : (
                    <Image
                      src={"/icons/right-arrow-faq.svg"}
                      alt="down-arrow"
                      width={24}
                      height={24}
                    />
                  )}
                </div>
              </div>
              <div className="md:hidden">
                <h4 className="font-semibold">{item.question}</h4>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    openIndex === index ? "mt-4 max-h-[500px]" : "max-h-0"
                  }`}
                >
                  <p className="max-w-[760px] text-sm text-gray-300">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
