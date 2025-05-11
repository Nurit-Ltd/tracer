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
                priority
              />
            </Link>
            <div className="flex gap-4 md:gap-14">
              <div className="">
                <p className="text-normal font-chakra-petch text-sm uppercase leading-[1.3em] tracking-[-0.01em] text-grey-200">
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
                <p className="text-normal font-chakra-petch text-sm uppercase leading-[1.3em] tracking-[-0.01em] text-grey-200">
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
            />
          </Link>
        </div>
        <div className="mt-3 flex flex-col gap-6 border-t border-grey-100 pb-2 pt-2.5 font-britti-sans text-sm font-normal text-grey-200 sm:mt-0 md:flex-row md:justify-between">
          <p className="">
            {new Date().getFullYear()} Tracer.cloud Inc | A US Delaware
            Corporation, registered at 9 Wall Street, Suite 168 New York, NY
            10005
          </p>
          <p className="shrink-0">made by tonik</p>
        </div>
      </div>
      <Image
        src="/images/footer-image-small.webp"
        alt="Footer decorative image"
        layout="responsive"
        width={1440}
        height={48}
        className="h-full max-h-12 w-full object-cover md:hidden"
        sizes="(max-width: 768px) 100vw, 100vw"
      />

      <Image
        src="/images/footer-image-large.webp"
        alt="Footer decorative image"
        layout="responsive"
        width={320}
        height={48}
        className="hidden h-full max-h-12 w-full object-cover md:flex"
        sizes="(max-width: 768px) 100vw, 100vw"
      />
    </footer>
  );
};
export default CookiePageFooter;
