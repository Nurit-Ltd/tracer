import Image from "next/image";
import WhyMonitoringTitleMobile from "./whyMonitoringTitleMobile";
import WhyMonitoringTitleLarger from "./whyMonitoringTitleLarger";

const WhyMonitoringSection = () => {
  return (
    <section className="relative overflow-y-clip pb-4 md:pb-[86px]">
      <div className="border-y border-grey-100">
        <div className="container_fluid flex w-full items-center gap-14 bg-background py-3 md:gap-24 md:py-2.5">
          <Image
            src={"/images/tracer-icon.svg"}
            alt="Tracer icon"
            width={123}
            height={29}
            className="h-3 w-auto shrink-0"
          />
          <div className="flex w-full justify-between gap-2 font-chakra-petch text-sm font-normal uppercase tracking-[-0.01em] text-foreground">
            <span>the</span>
            <span className="sm:ml-[12%]">tracer</span>
            <span>technology</span>
          </div>
        </div>
      </div>
      <div className="container_fluid pt-10">
        <h2 className="sr-only">Why Monitoring as the Solution</h2>
        <div className="relative font-britti-sans text-6xl font-normal leading-[0.8em] tracking-[-0.04em] text-foreground lg:text-8xl">
          {/* Title for larger screens */}
          <WhyMonitoringTitleLarger />
          {/* Title for smaller screens */}
          <WhyMonitoringTitleMobile />
        </div>
        <div className="flex flex-col gap-14 pt-10 md:pt-[220px] lg:gap-[72px] lg:pt-[330px]">
          <div className="flex flex-col gap-10 md:flex-row md:justify-between lg:gap-20">
            <div className="font-britti-sans text-xl font-normal leading-none tracking-[-0.02em] text-foreground md:max-w-[520px] md:text-2xl lg:text-[32px]">
              Modern science is going software-first. With AI and digital tools,
              researchers are moving fast — and becoming one of the largest
              developer communities. They want
              <span className="mx-0.5 inline-flex items-center align-middle">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g id="change-finance-money-cash-bank 1">
                    <g id="Ebene_1">
                      <g id="Group">
                        <path
                          id="Vector"
                          d="M16.9997 18.7498L11.2492 18.7498L11.2497 14.9998C11.2497 14.9023 11.1927 14.8133 11.1042 14.7728C11.0157 14.7318 10.9112 14.7463 10.8372 14.8098L3.83716 20.8098C3.72616 20.9043 3.72616 21.0943 3.83716 21.1893L10.8372 27.1893C10.9112 27.2528 11.0157 27.2673 11.1042 27.2268C11.1927 27.1863 11.2497 27.0973 11.2497 26.9998L11.2492 23.2498L16.9997 23.2498C17.1377 23.2498 17.2497 23.1378 17.2497 22.9998L17.2497 18.9998C17.2497 18.8618 17.1377 18.7498 16.9997 18.7498ZM10.9992 19.2498L16.7497 19.2498L16.7497 22.7498L10.9992 22.7498C10.9327 22.7498 10.8692 22.7763 10.8222 22.8228C10.7752 22.8693 10.7492 22.9338 10.7492 22.9998L10.7497 26.4563L4.38366 20.9998L10.7497 15.5433L10.7492 18.9998C10.7492 19.0663 10.7757 19.1298 10.8222 19.1768C10.8687 19.2238 10.9327 19.2498 10.9992 19.2498Z"
                          fill="black"
                          stroke="black"
                          stroke-width="0.3"
                        />
                        <path
                          id="Vector_2"
                          d="M20.8955 6.7727C20.8065 6.8132 20.75 6.9022 20.75 6.9997L20.7505 10.7497L15 10.7497C14.862 10.7497 14.75 10.8617 14.75 10.9997L14.75 14.9997C14.75 15.1377 14.862 15.2497 15 15.2497L20.7505 15.2497L20.75 18.9997C20.75 19.0972 20.8065 19.1862 20.8955 19.2267C20.9845 19.2672 21.0885 19.2532 21.1625 19.1892L28.1625 13.1892C28.2185 13.1417 28.25 13.0727 28.25 12.9997C28.25 12.9267 28.2185 12.8577 28.1625 12.8097L21.1625 6.8097C21.0885 6.7462 20.9845 6.7317 20.8955 6.7727ZM27.6155 12.9997L21.25 18.4562L21.2505 14.9997C21.2505 14.9332 21.224 14.8697 21.1775 14.8227C21.131 14.7757 21.067 14.7497 21.0005 14.7497L15.25 14.7497L15.25 11.2497L21.0005 11.2497C21.067 11.2497 21.1305 11.2232 21.1775 11.1767C21.2245 11.1302 21.2505 11.0662 21.2505 10.9997L21.25 7.5432L27.6155 12.9997Z"
                          fill="black"
                          stroke="black"
                          stroke-width="0.3"
                        />
                      </g>
                    </g>
                  </g>
                </svg>
              </span>
              flexibility and
              <span className="mx-0.5 inline-flex items-center align-middle">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g id="eye-medical-doctor-hospital-clinic-ambulance 2">
                    <g id="Ebene_1">
                      <g id="Group">
                        <path
                          id="Vector"
                          d="M29.1922 15.84C29.1332 15.7695 23.2132 8.75 15.9998 8.75C8.78625 8.75 2.86625 15.7695 2.80775 15.84C2.73075 15.933 2.73075 16.067 2.80775 16.16C2.86625 16.2305 8.78625 23.25 15.9998 23.25C23.2132 23.25 29.1332 16.2305 29.1922 16.16C29.2687 16.067 29.2687 15.933 29.1922 15.84ZM15.9998 22.75C9.62375 22.75 4.25275 17.0365 3.33125 16C4.25225 14.963 9.61925 9.25 15.9998 9.25C22.3757 9.25 27.7468 14.963 28.6683 16C27.7468 17.0365 22.3757 22.75 15.9998 22.75Z"
                          fill="black"
                          stroke="black"
                          stroke-width="0.3"
                        />
                        <path
                          id="Vector_2"
                          d="M16 10.75C13.105 10.75 10.75 13.105 10.75 16C10.75 18.895 13.105 21.25 16 21.25C18.895 21.25 21.25 18.895 21.25 16C21.25 13.105 18.895 10.75 16 10.75ZM16 20.75C13.381 20.75 11.25 18.619 11.25 16C11.25 13.381 13.381 11.25 16 11.25C18.619 11.25 20.75 13.381 20.75 16C20.75 18.619 18.619 20.75 16 20.75Z"
                          fill="black"
                          stroke="black"
                          stroke-width="0.3"
                        />
                        <path
                          id="Vector_3"
                          d="M16 13.75C14.7595 13.75 13.75 14.7595 13.75 16C13.75 17.2405 14.7595 18.25 16 18.25C17.2405 18.25 18.25 17.2405 18.25 16C18.25 14.7595 17.2405 13.75 16 13.75ZM16 17.75C15.035 17.75 14.25 16.965 14.25 16C14.25 15.035 15.035 14.25 16 14.25C16.965 14.25 17.75 15.035 17.75 16C17.75 16.965 16.965 17.75 16 17.75Z"
                          fill="black"
                          stroke="black"
                          stroke-width="0.3"
                        />
                      </g>
                    </g>
                  </g>
                </svg>
              </span>
              visibility, not no-code shortcuts.
            </div>
            <Image
              src={"/images/monitoring-solution.webp"}
              alt="Monitoring solution"
              width={1416}
              height={520}
              className="h-auto w-full md:w-1/2 md:max-w-[708px] xl:w-full"
            />
          </div>

          <div className="flex flex-col-reverse gap-10 md:flex-row md:items-end md:justify-between lg:gap-20">
            <Image
              src={"/images/better-information-image.webp"}
              alt="Better information"
              width={453}
              height={382}
              className="h-auto w-full md:w-2/5 lg:w-auto"
            />
            <div className="w-full max-w-[700px] flex-1">
              <span className="font-britti-sans text-2xl font-normal tracking-[-0.02em] text-foreground md:text-3xl lg:text-[40px]">
                Science needs
              </span>
              <h3 className="mt-3 font-britti-sans text-[40px] font-normal tracking-[-0.02em] text-foreground md:text-6xl md:tracking-[-0.04em] lg:text-6xl xl:text-8xl">
                better information
              </h3>
              <div className="my-6 flex flex-col space-y-2 text-sm font-normal text-foreground md:w-full md:text-base lg:my-10 xl:w-3/5">
                <span>Clearer signals.</span>
                <span className="md:mr-[15%] md:self-center">
                  Real-time visibility.
                </span>
                <span className="md:self-end">Context they can act on.</span>
              </div>
              <p className="font-britti-sans text-sm font-normal leading-none text-foreground md:text-base">
                Because in high-stakes decision making, every wrong assumption
                costs time, money, and opportunity. Generic monitoring tools
                weren&apos;t built for this. They miss the nuance, ignore the
                workflows, and fail to meet the security and data demands of
                scientific environments.
              </p>
            </div>
          </div>
        </div>
      </div>
      <span className="absolute -bottom-px left-0 hidden h-[62px] w-[33%] bg-foreground md:block"></span>
    </section>
  );
};
export default WhyMonitoringSection;
