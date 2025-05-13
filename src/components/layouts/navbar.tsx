import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems } from "@/data/nav-items";
import { cn } from "@/lib/utils";
import { MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Sidebar from "./sidebar";

const NavbarSection = ({ className }: { className?: string }) => {
  return (
    <header
      className={cn(
        "container_fluid fixed inset-x-4 top-4 z-[999] bg-background/10 py-2 text-background backdrop-blur-md transition-all duration-300 ease-in-out hover:text-gray-300",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <Link href="/">
          <Image
            src="/icons/logo-txt.svg"
            alt="logo"
            width={123}
            height={28.49}
          />
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link className="nav_link" href={item.link}>
                  {item.name}
                </Link>
              </li>
            ))}
            <Link
              role="button"
              href="#"
              className="bg-background px-8 py-3 text-foreground transition-all duration-300 ease-in-out hover:bg-gray-300"
            >
              Get a Demo
            </Link>
          </ul>
        </nav>

        {/* Mobile Nav */}
        <Sheet>
          <SheetTrigger className="lg:hidden">
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side="top" className="flex flex-col justify-end">
            <SheetHeader>
              <SheetTitle />
              <SheetDescription />
              <Sidebar />
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default NavbarSection;
