import { scienceCardData } from "@/data/scienceCardData";
import Image from "next/image";

const ScienceAiDawn = () => {
  return (
    <section>
      <div className="container_fluid">
        <div className="h-[800px] w-full bg-amber-200 bg-[url('/images/platform/line-bg-one.svg')] bg-cover bg-no-repeat lg:h-[500px] xl:h-[483px]">
          <div className="pt-10 lg:pt-[70px]">
            <h4 className="font-britti-sans text-foreground max-w-[453px] text-[32px] leading-[30px] font-normal tracking-[-2%] lg:text-[40px] lg:leading-[38px]">
              The dawn of AI in science requires a new approach
            </h4>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-[50px] lg:grid-cols-3">
              {scienceCardData.map((card, index) => (
                <div
                  key={index}
                  className="space-y-8 border border-[#E8E8E8] bg-[#FCFCFC] p-4 lg:space-y-12"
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
                    <h4 className="font-britti-sans text-foreground text-[24px] leading-[22px] font-normal tracking-[-2%] lg:text-[40px] lg:leading-[38px]">
                      {card.title}
                    </h4>
                    <p className="font-britti-sans text-foreground text-sm leading-[17px] font-normal md:text-base">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScienceAiDawn;
