type FooterLink = {
  title: string;
  href: string;
};

type FooterSection = {
  title: string;
  links: FooterLink[];
};

export const CookieFooterData: {
  companyLinks: FooterSection;
  productLinks: FooterSection;
} = {
  companyLinks: {
    title: "Company",
    links: [
      {
        title: "About",
        href: "/about",
      },
      {
        title: "Blog",
        href: "/blog",
      },
      {
        title: "Resources",
        href: "/resources",
      },
      {
        title: "Terms & Conditions",
        href: "/terms-conditions",
      },
      {
        title: "Cookies Policy",
        href: "/cookies",
      },
    ],
  },
  productLinks: {
    title: "Product",
    links: [
      {
        title: "Platform",
        href: "/platform",
      },
      {
        title: "Changelog",
        href: "/changelog",
      },
      {
        title: "Technology",
        href: "/technology",
      },
      {
        title: "Performance",
        href: "/performance",
      },
      {
        title: "Intelligence",
        href: "/intelligence",
      },
      {
        title: "Debug",
        href: "/debug",
      },
    ],
  },
};
