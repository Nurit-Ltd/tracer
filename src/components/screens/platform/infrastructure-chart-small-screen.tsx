import Image from "next/image";

const InfrastructureChartSmallScreen = () => {
  return (
    <div className="text-white">
      <div>
        <div className="pt-12">
          <div className="flex h-[100px] w-full border-t border-[#404040] min-[550px]:h-[150px]">
            <div className="h-[80px] w-[17%] border-b border-[#404040] pl-1 min-[550px]:h-[115px] min-[550px]:pl-2">
              <div className="relative h-[80px] border-b border-l border-[#404040] min-[550px]:h-[115px]">
                <div className="absolute bottom-[-3.5px] left-[-3.5px] z-30 h-[7px] w-[7px] rounded-[1px] bg-[#22CEDD]"></div>
              </div>
            </div>
            <div className="w-[20%]">
              <div className="relative h-[80px] border-b border-l border-[#404040] min-[550px]:h-[115px]">
                <div className="absolute bottom-[-3.5px] left-[-3.5px] z-30 h-[7px] w-[7px] rounded-[1px] bg-[#22CEDD]"></div>
              </div>
            </div>
            <div className="relative w-[30%]">
              <div className="relative h-[80px] border-l border-[#404040] min-[550px]:h-[115px]">
                <div className="absolute bottom-[-3.5px] left-[-3.5px] z-30 h-[7px] w-[7px] rounded-[1px] bg-[#22CEDD]"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0">
                <Image
                  src="/images/platform/sm-line-sp-wave-1.svg"
                  alt="sm-line-sp-wave-1"
                  width={0}
                  height={100}
                  sizes="100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
            <div className="relative w-[30%]">
              <div className="relative h-[80px] border-l border-[#404040] min-[550px]:h-[115px]">
                <div className="absolute bottom-[-3.5px] left-[-3.5px] z-30 h-[7px] w-[7px] rounded-[1px] bg-[#22CEDD]"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0">
                <Image
                  src="/images/platform/sm-line-sp-wave-2.svg"
                  alt="sm-line-sp-wave-1"
                  width={0}
                  height={100}
                  sizes="100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
            <div className="w-[3%]">
              <div className="relative h-[80px] border-b border-l border-[#404040] min-[550px]:h-[115px]">
                <div className="absolute bottom-[-3.5px] left-[-3.5px] z-30 h-[7px] w-[7px] rounded-[1px] bg-[#22CEDD]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfrastructureChartSmallScreen;
