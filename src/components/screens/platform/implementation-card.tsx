import Image from "next/image";

const ImplementationCard = () => {
  return (
    <div>
      <div className="grid grid-cols-6 pt-20 md:gap-6">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div className="bg-background flex h-[97px] items-center justify-center border border-[#E8E8E8] p-4 md:h-[215px]">
          <Image
            src="/images/platform/imp-bash.svg"
            alt="imp-bash"
            width={60}
            height={24}
            className="object-contain md:h-[47px] md:w-[111px]"
            priority
          />
        </div>
        <div className="bg-background flex h-[97px] items-center justify-center border border-[#E8E8E8] p-4 md:h-[215px]">
          <Image
            src="/images/platform/impl-2.svg"
            alt="imp-bash"
            width={47}
            height={58}
            className="object-contain md:h-[94px] md:w-[76px]"
            priority
          />
        </div>
        <div className="bg-background flex h-[97px] items-center justify-center border border-[#E8E8E8] p-4 md:h-[215px]">
          <Image
            src="/images/platform/impl-3.svg"
            alt="imp-bash"
            width={49}
            height={23}
            className="object-contain md:h-[49px] md:w-[126px]"
            priority
          />
        </div>
        <div className="bg-background flex h-[97px] items-center justify-center border border-[#E8E8E8] p-4 md:h-[215px]">
          <Image
            src="/images/platform/impl-4.svg"
            alt="imp-bash"
            width={45}
            height={27}
            className="object-contain md:h-[52px] md:w-[88px]"
            priority
          />
        </div>
        <div className="bg-background flex h-[97px] items-center justify-center border border-[#E8E8E8] p-4 md:h-[215px]">
          <Image
            src="/images/platform/impl-5.svg"
            alt="imp-bash"
            width={64}
            height={13}
            className="object-contain md:h-[25px] md:w-[124px]"
            priority
          />
        </div>
        <div></div>
        <div></div>
        <div className="bg-background flex h-[97px] items-center justify-center border border-[#E8E8E8] p-4 md:h-[215px]">
          <Image
            src="/images/platform/impl-6.svg"
            alt="imp-bash"
            width={60}
            height={32}
            className="object-contain md:h-[64px] md:w-[113px]"
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default ImplementationCard;
