/* eslint-disable @next/next/no-img-element */
"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

interface HeaderProps {
  className?: string;
}

const navItems = ["Technology", "Platform", "About", "Blog", "Resources"];

const Navbar: React.FC<HeaderProps> = ({ className = "" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header
      className={`container fixed left-0 right-0 top-[8px] z-50 mx-auto bg-[#dedede]/20 shadow-sm ${className}`}
    >
      <div className="container mx-auto px-4 py-3 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img
              src="/images/technology/tracer_logo-black_on_transparent 2.svg"
              alt="Tracer Logo"
              className="h-5"
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden items-center space-x-8 md:flex">
            {navItems.map((item) => (
              <div
                key={item}
                className="cursor-pointer font-britti-sans text-sm font-normal text-[#202020] hover:text-gray-600"
              >
                {item}
              </div>
            ))}
            <Button className="rounded-none bg-[#E8E8E8] px-4 py-2 font-britti-sans text-sm font-normal text-gray-800 hover:bg-gray-300">
              Get a Demo
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <Button
            className="text-gray-800 md:hidden"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            variant="ghost"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mt-3 rounded-md bg-white p-4 shadow-md md:hidden">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <div
                  key={item}
                  className="cursor-pointer font-britti-sans text-sm font-normal text-[#202020] hover:text-gray-600"
                >
                  {item}
                </div>
              ))}
              <Button className="w-full bg-[#E8E8E8] font-britti-sans text-sm font-normal text-gray-800 hover:bg-gray-300">
                Get a Demo
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
