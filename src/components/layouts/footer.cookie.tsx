import { CookieFooterData } from "@/data/cookieFooterData";
import Image from "next/image";
import Link from "next/link";

const CookiePageFooter = () => {
  return (
    <footer className="bg-background">
      <div className="container_fluid">
        <div className="flex flex-col items-start justify-between gap-[72px] pt-8 sm:flex-row sm:gap-0 sm:pb-40">
          <div className="flex flex-col items-start gap-12 sm:flex-row md:gap-32">
            <Link href={"/"}>
              <Image
                src={"/images/tracer-logo.svg"}
                width={123}
                height={29}
                alt="Tracer logo"
              />
            </Link>
            <div className="flex gap-4 md:gap-14">
              <div className="">
                <p className="text-grey-200 text-normal font-chakra-petch text-sm uppercase leading-[1.3em] tracking-[-0.01em]">
                  {CookieFooterData.companyLinks.title}
                </p>
                <ul className="mt-4 flex flex-col gap-1 font-britti-sans text-base font-normal tracking-[-0.01em] text-foreground sm:mt-10 sm:text-lg">
                  {CookieFooterData.companyLinks.links.map((link, index) => (
                    <li key={index}>
                      <Link href={link.href}>{link.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="">
                <p className="text-grey-200 text-normal font-chakra-petch text-sm uppercase leading-[1.3em] tracking-[-0.01em]">
                  {CookieFooterData.productLinks.title}
                </p>
                <ul className="mt-4 flex flex-col gap-1 font-britti-sans text-base font-normal tracking-[-0.01em] text-foreground sm:mt-10 sm:text-lg">
                  {CookieFooterData.productLinks.links.map((link, index) => (
                    <li key={index}>
                      <Link href={link.href}>{link.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <Link
            href={"#"}
            className="font-sm flex cursor-pointer items-center gap-1 self-end font-chakra-petch font-normal uppercase tracking-[-0.01em] text-foreground sm:self-start"
          >
            Back to top{" "}
            <Image
              src={"/images/up-arrow.svg"}
              width={7.5}
              height={10}
              alt="Up arrow"
              className="h-2.5 w-auto"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
};
export default CookiePageFooter;
