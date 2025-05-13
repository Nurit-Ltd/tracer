import NavbarSection from "@/components/layouts/navbar";
import Image from "next/image";
import Link from "next/link";

const NotFound = () => {
  return (
    <>
      <NavbarSection
        className="bg-[#DEDEDE33] text-foreground"
        btnColor="bg-grey-100 text-foreground"
        logoBlack="true"
        navItemColor="text-foreground hover:text-gray-400"
      />
      <section>
        <div className="relative bg-[url(/images/not-found-page/bg-lines.svg)] bg-contain bg-center bg-repeat-y">
          <div className="container_fluid flex flex-col pb-[92px] pt-[107px] md:pb-10 md:pt-40">
            <div className="w-full max-w-[500px] md:max-w-[654px]">
              <h1 className="font-chakra-petch text-[56px] font-normal leading-[48px] tracking-[-0.09em] text-foreground md:text-[136px] md:leading-[104px]">
                404
              </h1>
              <h2 className="mt-2 font-britti-sans text-2xl font-normal tracking-[-0.02em] text-foreground md:mt-4 md:text-5xl">
                Oops! page not found.
              </h2>
              <p className="mt-6 font-britti-sans text-base font-normal text-foreground/80 md:mt-8 md:text-2xl md:tracking-[-0.01em]">
                The page you are looking for might have been removed, had its
                name changed, or is temporarily unavailable.
              </p>
            </div>
            <Link
              href="/"
              aria-label="Talk to an expert"
              className="leading-0 mt-10 flex h-12 w-fit items-center justify-center bg-grey-100 px-8 py-4 font-britti-sans text-base font-normal text-foreground md:mt-16"
            >
              Talk to an Expert
            </Link>
          </div>
          <span className="aria-hidden absolute -bottom-px right-0 hidden h-[152px] w-[34.6%] bg-foreground md:block"></span>
        </div>
        <div className="relative h-full">
          <Image
            src="/images/not-found-page/404-car-small.webp"
            alt="404 error page car image"
            layout="responsive"
            width={100}
            height={100}
            className="md:hidden"
            sizes="(max-width: 768px) 100vw, 100vw"
            priority={false}
          />

          <Image
            src="/images/not-found-page/404-car-large.webp"
            alt="404 error page car image"
            layout="responsive"
            width={100}
            height={100}
            className="hidden md:flex"
            sizes="(max-width: 768px) 100vw, 100vw"
            priority={false}
          />
          <span className="aria-hidden absolute -top-px left-0 h-[46px] w-[35%] bg-background md:hidden"></span>
        </div>
      </section>
    </>
  );
};
export default NotFound;
