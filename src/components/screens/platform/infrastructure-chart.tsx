import Image from "next/image";

const InfrastructureChart = () => {
  return (
    <div className="pt-28">
      <div className="flex h-[290px] w-full border-t border-[#404040] lg:h-[300px] xl:h-[360px]">
        <div className="h-[255px] w-[17%] border-b border-[#404040] pl-7 xl:h-[290px]">
          <div className="relative h-[255px] border-b border-l border-[#404040] xl:h-[290px]">
            <div className="absolute bottom-[-12px] left-[-12px] h-6 w-6 rounded bg-[#22CEDD]"></div>
          </div>
        </div>
        <div className="w-[20%]">
          <div className="relative h-[255px] border-b border-l border-[#404040] xl:h-[290px]">
            <div className="absolute bottom-[-12px] left-[-12px] z-30 h-6 w-6 rounded bg-[#22CEDD]"></div>
          </div>
        </div>
        <div className="relative w-[30%]">
          <div className="relative h-[255px] border-l border-[#404040] xl:h-[290px]">
            <div className="absolute bottom-[-12px] left-[-12px] z-30 h-6 w-6 rounded bg-[#22CEDD]"></div>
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfrastructureChart;
