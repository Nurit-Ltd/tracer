"use client";

import Link from "next/link";
import { CookieNavData } from "../screens/cookies/CookieNavData";
import Image from "next/image";
import { useState } from "react";
import CookiePageMobileNav from "./mobileNav.cookies";

const CookiePageNav = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="container_fluid fixed top-4 left-1/2 z-40 w-full -translate-x-1/2">
        <div className="bg-wh-bg-nav flex h-[52px] items-center justify-between px-2 backdrop-blur-md md:h-[65px]">
          <Link href={"/"} className="flex items-center">
            <Image
              src={"/images/tracer-logo.svg"}
              alt="logo"
              width={123}
              height={29}
            />
          </Link>
          <div className="hidden items-center gap-10 lg:flex">
            <ul className="font-britti-sans text-foreground flex items-center gap-8 px-2 text-base leading-0 font-normal">
              {CookieNavData.navLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>

            <Link
              href="/"
              aria-label="Get a Demo"
              className="bg-grey-100 text-foreground font-britti-sans flex h-12 w-fit items-center justify-center px-8 py-4 text-base leading-0 font-normal"
            >
              Get a Demo
            </Link>
          </div>
          <div className="flex items-center lg:hidden">
            <Image
              src={"/images/hamburger.svg"}
              alt="hamburger"
              width={36}
              height={24}
              className="cursor-pointer"
              onClick={() => setMobileMenuOpen(true)}
            />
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
