"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface HeaderProps {
  className?: string;
}

const navItems = ["Technology", "Platform", "About", "Blog", "Resources"];

const Navbar: React.FC<HeaderProps> = ({ className = "" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header
      className={`fixed top-[8px] right-0 left-0 z-50 container mx-auto bg-[#DEDEDE] shadow-sm ${className}`}
    >
      <div className="container mx-auto px-4 py-3 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Image
              src="/images/technology/technologypagelogo.svg"
              alt="Tracer Logo"
              width={100} 
              height={24} 
              className="h-5 cursor-pointer w-auto"
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden items-center space-x-8 md:flex">
            {navItems.map((item) => (
              <div
                key={item}
                className="font-britti-sans cursor-pointer text-sm font-normal text-[#202020] hover:text-gray-600"
              >
                {item}
              </div>
            ))}
            <Button className="font-britti-sans rounded-none bg-[#E8E8E8] px-4 py-2 text-sm font-normal text-gray-800 hover:bg-gray-300">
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
                  className="font-britti-sans cursor-pointer text-sm font-normal text-[#202020] hover:text-gray-600"
                >
                  {item}
                </div>
              ))}
              <Button className="font-britti-sans w-full bg-[#E8E8E8] text-sm font-normal text-gray-800 hover:bg-gray-300">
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
