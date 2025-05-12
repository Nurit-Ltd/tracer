"use client";

import { faqData, FaqItem } from "@/data/faqData";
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
                <div className="flex gap-10">
                  <span>{item.id}</span>
                  <div className="hidden md:block">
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
                <div className="pt-1">
                  {openIndex === index ? <div>a</div> : <div>a</div>}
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
