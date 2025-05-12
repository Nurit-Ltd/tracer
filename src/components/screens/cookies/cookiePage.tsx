import { cookiePolicyContents } from "@/data/cookiePolicyContents";

const CookiePageSection = () => {
  const {
    title,
    updatedDate,
    intro,
    definitions,
    typesOfCookiesWeUse,
    cookieTypes,
    yourChoices,
    contact,
  } = cookiePolicyContents;

  return (
    <section className="pb-10 pt-[100px] md:pb-24 md:pt-44">
      <div className="container_fluid">
        <header>
          <h1 className="font-britti-sans text-5xl leading-none tracking-tighter text-foreground md:text-[104px]">
            {title}
          </h1>
        </header>

        <article className="mt-[72px] flex w-full max-w-[800px] flex-col gap-6 font-britti-sans text-sm font-normal text-foreground md:gap-10 md:text-base">
          <section className="flex flex-col gap-6 md:gap-10">
            <h2 className="text-3xl font-normal leading-tight md:text-[56px]">
              Cookies Policy
            </h2>
            <p className="text-muted text-sm">
              Our Cookies Policy was last updated on {updatedDate}
            </p>
            <p className="whitespace-pre-line">{intro}</p>
          </section>

          <section>
            <h3 className="text-2xl font-normal md:text-[40px]">
              Interpretation and Definitions
            </h3>

            <div className="mt-4">
              <h4 className="text-xl md:text-[32px]">Interpretation</h4>
              <p className="mt-2">{definitions.interpretation}</p>
            </div>

            <div className="mt-6">
              <h4 className="text-xl md:text-[32px]">Definitions</h4>

              <p className="mt-2">{definitions.defTitle}</p>
              <ul className="list-disc pl-5">
                {definitions.list.map((item, index) => (
                  <li key={index}>{item.definition}</li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-2xl font-normal md:text-[40px]">
              The Use of the Cookies
            </h3>

            <div className="mt-6">
              <h4 className="text-xl md:text-[32px]">
                {typesOfCookiesWeUse.title}
              </h4>
              <p className="mt-3 md:mt-4">{typesOfCookiesWeUse.description}</p>
            </div>
            {cookieTypes.map((cookie, index) => (
              <div key={index} className="mt-6">
                <h4 className="text-lg font-medium md:text-xl">
                  {cookie.title}
                </h4>
                <ul className="mt-2 space-y-1 pl-5">
                  <li>Type: {cookie.type}</li>
                  <li>Administered by: {cookie.administeredBy}</li>
                  <li>Purpose: {cookie.purpose}</li>
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h3 className="text-2xl font-normal md:text-[40px]">
              Your Choices Regarding Cookies
            </h3>
            <p className="mt-4 whitespace-pre-line">{yourChoices}</p>
          </section>

          <section>
            <h3 className="text-2xl font-normal md:text-[40px]">Contact Us</h3>
            <p className="mt-4">{contact.message}</p>
            <ul className="mt-2 list-disc pl-5">
              {contact.list.map((item, index) => (
                <li key={index}>
                  {item.text} [{item.href}]
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </section>
  );
};

export default CookiePageSection;
