import React from "react";

interface CookiePageMobileNavProps {
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>; // Type for state setter
}

const CookiePageMobileNav: React.FC<CookiePageMobileNavProps> = ({
  setMobileMenuOpen,
}) => {
  return (
    <div className="bg-wh-bg-nav fixed inset-0 z-50 p-4 backdrop-blur-[60px]">
      {/* Close button */}
      <p
        className="cursor-pointer font-bold text-black"
        onClick={() => setMobileMenuOpen(false)} // Close the mobile menu
      >
        Close
      </p>
    </div>
  );
};

export default CookiePageMobileNav;
