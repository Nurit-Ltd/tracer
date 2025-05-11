import { implementationData } from "@/data/implementationItemData";
import Image from "next/image";

const ImplementationCard = () => {
  return (
    <div>
      <div className="grid grid-cols-3 gap-3 pt-6 md:grid-cols-6 md:gap-6 md:pt-20">
        {implementationData.map((item, index) => (
          <div
            key={index}
            className={`${
              item
                ? "bg-background flex h-[97px] items-center justify-center border border-[#E8E8E8] p-4 md:h-[140px] xl:h-[215px]"
                : "hidden md:block"
            }`}
          >
            {item && (
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                className={`object-contain`}
                style={{
                  width: `${item.mdWidth}px`,
                  height: `${item.mdHeight}px`,
                }}
                priority
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImplementationCard;
