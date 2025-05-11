"use client";

import Link from "next/link";
import { CookieNavData } from "../../data/CookieNavData";
import Image from "next/image";
import { useState } from "react";
import CookiePageMobileNav from "./mobileNav.cookies";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const CookiePageNav = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="container_fluid fixed left-1/2 top-4 z-40 w-full -translate-x-1/2">
        <div className="flex h-[52px] items-center justify-between bg-wh-bg-nav px-2 backdrop-blur-md md:h-[65px]">
          <Link href={"/"} className="flex items-center">
            <Image
              src={"/images/tracer-logo.svg"}
              alt="logo"
              width={123}
              height={29}
            />
          </Link>
          <div className="hidden items-center gap-6 md:flex lg:gap-10">
            <ul className="leading-0 flex items-center gap-5 px-2 font-britti-sans text-base font-normal text-foreground lg:gap-8">
              {CookieNavData.navLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>

            <Link
              href="/"
              aria-label="Get a Demo"
              className="leading-0 flex h-12 w-fit items-center justify-center bg-grey-100 px-8 py-4 font-britti-sans text-base font-normal text-foreground"
            >
              Get a Demo
            </Link>
          </div>
          <div className="flex items-center md:hidden">
            <Sheet>
              <SheetTrigger>
                <Image
                  src={"/images/hamburger.svg"}
                  alt="hamburger"
                  width={36}
                  height={24}
                  className="cursor-pointer"
                />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="flex !w-full max-w-full flex-col justify-between border-none bg-wh-bg-nav p-4 text-background backdrop-blur-[60px] md:w-auto"
              >
                <SheetHeader className="mb-4">
                  <SheetTitle className="flex items-center justify-between text-lg">
                    <Link href={"/"} className="flex w-fit items-center">
                      <Image
                        src={"/images/tracer-logo-white.svg"}
                        alt="Tracer logo"
                        width={123}
                        height={29}
                        className="cursor-pointer"
                      />
                    </Link>
                  </SheetTitle>
                </SheetHeader>
                <div className="">
                  <ul className="flex flex-col gap-4 font-britti-sans text-[32px] font-normal">
                    {CookieNavData.navLinks.map((link, index) => (
                      <li key={index}>
                        <Link href={link.href}>{link.name}</Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/"
                    aria-label="Get a Demo"
                    className="leading-0 mt-6 flex h-10 w-full items-center justify-center bg-grey-100 px-8 font-britti-sans text-sm font-normal text-foreground"
                  >
                    Get a Demo
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      {isMobileMenuOpen && (
        <CookiePageMobileNav setMobileMenuOpen={setMobileMenuOpen} />
      )}
    </>
  );
};
export default CookiePageNav;
