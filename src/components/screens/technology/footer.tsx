"use client";

import Image from "next/image";
import React from "react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className=" bg-[#fbfbfb] pt-[32px] pb-[48px]">
      <div className="mx-auto relative w-full max-w-[1320px] px-4 sm:px-6 lg:px-4">
        <div className="flex flex-col">
          {/* Main content section */}
          <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-0">
            {/* Logo */}
            <div>
              <Image
                src="/images/technology/technologypagelogo.svg"
                alt="Tracer Logo"
                width={100}
                height={24}
                className="h-5 cursor-pointer w-auto"
              />
            </div>

            <div className="grid grid-cols-2 md:flex">
                {/* Company section */}
            <div className="md:ml-[125px]">
              <h3 className="font-['Chakra_Petch'] text-[14px] leading-[19px] font-normal text-[#868686] uppercase mt-6 md:mt-0">
                Company
              </h3>
              <ul className="mt-[20px] md:mt-[40px] flex flex-col space-y-3 md:space-y-4">
                <li className="cursor-pointer font-britti-sans text-[20px] font-normal text-[#202020]">
                  About
                </li>
                <li className="cursor-pointer font-britti-sans text-[20px] font-normal text-[#202020]">
                  Blog
                </li>
                <li className="cursor-pointer font-britti-sans text-[20px] font-normal text-[#202020]">
                  Resources
                </li>
                <li className="cursor-pointer font-britti-sans text-[20px] font-normal text-[#202020]">
                  Terms & Conditions
                </li>
                <li className="cursor-pointer font-britti-sans text-[20px] font-normal text-[#202020]">
                  Cookies Policy
                </li>
              </ul>
            </div>

            {/* Product section */}
            <div className="md:ml-[53px]">
              <h3 className="font-['Chakra_Petch'] text-[14px] leading-[19px] font-normal text-[#868686] uppercase mt-6 md:mt-0">
                Product
              </h3>
              <ul className="mt-[20px] md:mt-[40px] flex flex-col space-y-3 md:space-y-4">
                <li className="cursor-pointer font-britti-sans text-[20px] font-normal text-[#202020]">
                  Platform
                </li>
                <li className="cursor-pointer font-britti-sans text-[20px] font-normal text-[#202020]">
                  Changelog
                </li>
                <li className="cursor-pointer font-britti-sans text-[20px] font-normal text-[#202020]">
                  Technology
                </li>
                <li className="cursor-pointer font-britti-sans text-[20px] font-normal text-[#202020]">
                  Performance
                </li>
                <li className="cursor-pointer font-britti-sans text-[20px] font-normal text-[#202020]">
                  Intelligence
                </li>
                <li className="cursor-pointer font-britti-sans text-[20px] font-normal text-[#202020]">
                  Debug
                </li>
              </ul>
            </div>
            </div>

            {/* Back to Top */}
            <div
              className="mt-6 absolute md:top-0 bottom-20 right-5 md:mt-0 md:ml-auto md:mr-[16px] cursor-pointer"
              onClick={scrollToTop}
            >
              <p className="flex items-center font-['Chakra_Petch'] text-[14px] leading-[19px] font-normal text-[#202020] uppercase">
                BACK TO TOP
                <Image
                  src="/images/technology/up.svg"
                  alt="Up arrow"
                  width={10}
                  height={10}
                  className="ml-2 h-[10px] w-[7px]"
                />
              </p>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-[60px] md:mt-[100px] flex flex-col md:flex-row justify-between border-t border-[#e7e7e7] pt-[6px] gap-3 md:gap-0 text-center md:text-left">
            <p className="font-britti-sans text-[14px] leading-[14px] font-normal text-[#868686]">
              © 2025 Tracer.cloud Inc | A US Delaware Corporation, registered at 9 Wall Street, Suite 168 New York, NY 10005
            </p>
            <p className="font-britti-sans text-[14px] leading-[14px] font-normal text-[#868686]">
              made by tonik
            </p>
          </div>
        </div>
      </div>

      <Image
        src="/images/technology/footerdown.svg"
        alt="Footer down"
        width={1440}
        height={316}
        className="absolute bottom-0 left-0 max-h-[43px] w-full"
      />
    </footer>
  );
};

export default Footer;
