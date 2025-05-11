import Image from "next/image";
import Link from "next/link";

const FooterPlatform = () => {
  return (
    <footer className="bg-[#FCFCFC]">
      <div className="container_fluid">
        <div className="flex gap-[120px] pb-[160px] pt-8">
          <Link href={"/"}>
            <Image
              src={"/images/platform/logo-footer.svg"}
              alt="logo-footer"
              width={120}
              height={20}
            />
          </Link>
          <div className="flex gap-[56px]">
            <div className="space-y-10">
              <span className="font-chakra-petch text-sm uppercase leading-[19px] tracking-[-1%] text-[#868686]">
                Company
              </span>
              <ul className="space-y-1">
                <li>
                  <Link
                    href={"#"}
                    className="font-britti-sans text-xl font-normal leading-[22px] tracking-[-2%] text-foreground duration-300 hover:text-[#868686]"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href={"#"}
                    className="font-britti-sans text-xl font-normal leading-[22px] tracking-[-2%] text-foreground duration-300 hover:text-[#868686]"
                  >
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-10">
              <span className="font-chakra-petch text-sm uppercase leading-[19px] tracking-[-1%] text-[#868686]">
                Product
              </span>
              <ul className="space-y-1">
                <li>
                  <Link
                    href={"#"}
                    className="font-britti-sans text-xl font-normal leading-[22px] tracking-[-2%] text-foreground duration-300 hover:text-[#868686]"
                  >
                    Platform
                  </Link>
                </li>
                <li>
                  <Link
                    href={"#"}
                    className="font-britti-sans text-xl font-normal leading-[22px] tracking-[-2%] text-foreground duration-300 hover:text-[#868686]"
                  >
                    Changelog
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#E8E8E8] py-3">
          <p className="font-britti-sans text-sm font-normal leading-[100%] text-[#868686]">
            {" "}
            2025 Tracer.cloud Inc | A US Delaware Corporation, registered at 9
            Wall Street, Suite 168 New York, NY 10005
          </p>
          <p className="font-britti-sans text-sm font-normal leading-[100%] text-[#868686]">
            made by tonik
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterPlatform;
