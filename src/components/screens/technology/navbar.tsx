'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  className?: string;
}

const navItems = ['Technology', 'Platform', 'About', 'Blog', 'Resources'];

const Navbar: React.FC<HeaderProps> = ({ className = '' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header className={`bg-[#dedede]/20 container mx-auto  shadow-sm fixed top-[8px] left-0 right-0 z-50 ${className}`}>
      <div className="container mx-auto px-4 md:px-6 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img
              src="/images/technology/tracer_logo-black_on_transparent 2.svg"
              alt="Tracer Logo"
              className="h-5"
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <div
                key={item}
                className="text-[#202020] font-britti-sans hover:text-gray-600 text-sm font-normal cursor-pointer"
              >
                {item}
              </div>
            ))}
            <Button className="bg-[#E8E8E8] font-britti-sans text-gray-800 rounded-none hover:bg-gray-300 text-sm font-normal px-4 py-2">
              Get a Demo
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <Button
            className="md:hidden text-gray-800"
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-3 bg-white p-4 rounded-md shadow-md">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <div
                  key={item}
                  className="text-[#202020] font-britti-sans hover:text-gray-600 text-sm font-normal cursor-pointer"
                >
                  {item}
                </div>
              ))}
              <Button className="bg-[#E8E8E8] font-britti-sans text-gray-800 hover:bg-gray-300 w-full text-sm font-normal">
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
