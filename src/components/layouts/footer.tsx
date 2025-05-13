"use client";

import { footerLinks } from "@/data/footerLinks";
import Image from "next/image";
import Link from "next/link";

const FooterSection = () => {
  const getYear = () => new Date().getFullYear();
  return (
    <footer>
      <div className="container_fluid">
        <div className="relative flex flex-col gap-12 pb-[100px] pt-8 md:flex-row md:pb-[160px] lg:gap-[120px]">
          <Link href={"/"}>
            <Image
              src={"/images/platform/logo-footer.svg"}
              alt="logo-footer"
              width={120}
              height={20}
            />
          </Link>
          <div className="flex gap-4 sm:gap-[56px]">
            {footerLinks.map((section) => (
              <div key={section.title} className="space-y-10">
                <span className="font-chakra-petch text-sm uppercase leading-[19px] tracking-[-1%] text-grey-200">
                  {section.title}
                </span>
                <ul className="space-y-1">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="font-britti-sans text-base font-normal leading-[18px] tracking-[-2%] text-foreground duration-300 hover:text-grey-200 md:text-xl md:leading-[22px]"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="absolute bottom-4 right-4 md:bottom-auto md:top-8">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-1 font-chakra-petch text-sm font-normal text-foreground duration-500 ease-in-out hover:scale-110"
            >
              BACK TO TOP
              <Image
                src="/icons/platform/top-arrow.svg"
                alt="top-arrow"
                width={10}
                height={10}
              />
            </button>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-6 border-t border-[#E8E8E8] py-3 md:items-center lg:flex-row lg:gap-2">
          <p className="font-britti-sans text-sm font-normal leading-[100%] text-grey-200">
            {" "}
            {getYear()} Tracer.cloud Inc | A US Delaware Corporation, registered
            at 9 Wall Street, Suite 168 New York, NY 10005
          </p>
          <p className="font-britti-sans text-sm font-normal leading-[100%] text-grey-200">
            made by tonik
          </p>
        </div>
      </div>
      <div className="relative h-12 w-full">
        <Image
          src="/images/platform/footer-bg.png"
          alt="logo-footer"
          fill
          className="object-cover"
        />
      </div>
    </footer>
  );
};

export default FooterSection;
