type NavLink = {
  name: string;
  href: string;
};

type CookieNavDataType = {
  navLinks: NavLink[];
};

export const CookieNavData: CookieNavDataType = {
  navLinks: [
    { name: "Technology", href: "/technology" },
    { name: "Platform", href: "/platform" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Resources", href: "/resources" },
  ],
};
