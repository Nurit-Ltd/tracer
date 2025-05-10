import Image from "next/image";
import Link from "next/link";

const NotFound = () => {
  return (
    <section>
      <div className="relative bg-[url(/images/not-found-page/bg-lines.svg)] bg-contain bg-center bg-repeat-y">
        <div className="container_fluid flex flex-col pt-[107px] pb-[92px] md:pt-40 md:pb-10">
          <div className="w-full max-w-[500px] md:max-w-[654px]">
            <h1 className="font-chakra-petch text-foreground text-[56px] leading-[48px] font-normal tracking-[-0.09em] md:text-[136px] md:leading-[104px]">
              404
            </h1>
            <h2 className="text-foreground font-britti-sans mt-2 text-2xl font-normal tracking-[-0.02em] md:mt-4 md:text-5xl">
              Oops! page not found.
            </h2>
            <p className="text-foreground/80 font-britti-sans mt-6 text-base font-normal md:mt-8 md:text-2xl md:tracking-[-0.01em]">
              The page you are looking for might have been removed, had its name
              changed, or is temporarily unavailable.
            </p>
          </div>
          <Link
            href="/"
            aria-label="Talk to an expert"
            className="bg-grey-100 text-foreground font-britti-sans mt-10 flex h-12 w-fit items-center justify-center px-8 py-4 text-base leading-0 font-normal md:mt-16"
          >
            Talk to an Expert
          </Link>
        </div>
        <span className="aria-hidden bg-foreground absolute right-0 -bottom-px hidden h-[152px] w-[34.6%] md:block"></span>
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
        <span className="aria-hidden bg-background absolute -top-px left-0 h-[46px] w-[35%] md:hidden"></span>
      </div>
    </section>
  );
};
export default NotFound;
