"use client";
import PrimaryButton from "@/components/ui/primary-button";
import { infraData } from "@/data/infraData";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const InfrastructureReview = () => {
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const triggerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1280); // Tailwind xl breakpoint
    };

    checkScreenSize(); // Run once on mount
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  useEffect(() => {
    if (!isLargeScreen) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setVisibleIndex(index);
          }
        });
      },
      {
        root: null,
        threshold: 0.6,
      },
    );

    triggerRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      triggerRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [isLargeScreen]);

  const data = isLargeScreen ? infraData[visibleIndex] : infraData[0];

  return (
    <section className="relative bg-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 xl:grid-cols-2">
        {/* Left Heading */}
        <div className="bg-white px-6 py-12 xl:sticky xl:top-[80px] xl:h-screen">
          <h4 className="max-w-[580px] font-britti-sans text-[24px] leading-tight text-foreground md:text-[40px]">
            Infrastructure & Failure Prevention Services: Review the efficiency
            of your current setup and discover any actionable bottlenecks
          </h4>
        </div>

        {/* Right Content */}
        <div>
          {/* Content Block */}
          <div className="z-10 border-l border-[#E8E8E8] bg-white xl:sticky xl:top-[80px]">
            <div className="flex justify-between border-b border-t px-4 py-2.5">
              <span className="font-chakra-petch text-sm uppercase tracking-wider">
                {data.id}
              </span>
              <div className="flex gap-4 font-chakra-petch text-sm uppercase">
                <span>Tracer</span>
                <span>Services</span>
              </div>
            </div>
            <div className="p-2 md:p-4">
              <div className="relative h-[124px] w-full border border-[#E8E8E8] lg:h-[307px]">
                <Image
                  src={data.image}
                  alt={data.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col items-start justify-between gap-4 pb-0 pt-4 md:flex-row md:gap-0 md:pb-4">
                <div className="space-y-2">
                  <h4 className="max-w-[490px] font-britti-sans text-[24px] font-normal leading-[22px] tracking-[-2%] text-foreground md:text-[40px] md:leading-[38px]">
                    {data.title}
                  </h4>
                  <p className="max-w-[490px] font-britti-sans text-sm font-normal leading-[17px] text-foreground md:text-base">
                    {data.description}
                  </p>
                </div>
                <div className="w-[136px] md:w-[147px]">
                  <PrimaryButton title="Get a Demo" />
                </div>
              </div>
            </div>
          </div>

          {/* Trigger Zones only for large screen */}
          {isLargeScreen && (
            <div className="space-y-[30vh] pb-[40vh] pt-[20vh]">
              {infraData.map((_, index) => (
                <div
                  key={index}
                  ref={(el) => (triggerRefs.current[index] = el)}
                  data-index={index}
                  className="h-[80vh] w-full"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default InfrastructureReview;
