import { navItems } from "@/data/nav-items";
import Link from "next/link";

const Sidebar = () => {
  return (
    <aside className="pt-10">
      <ul className="flex flex-col items-start gap-2">
        {navItems.map((item) => (
          <li key={item.name}>
            <Link
              className="nav_link text-[32px] leading-normal"
              href={item.link}
            >
              {item.name}
            </Link>
          </li>
        ))}
        <Link
          role="button"
          href="#"
          className="bg-background px-8 py-3 text-foreground w-full inline-block text-center"
        >
          Get a Demo
        </Link>
      </ul>
    </aside>
  );
};

export default Sidebar;
