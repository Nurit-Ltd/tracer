import React from 'react';

const Datastays = () => {
  return (
    <section className="bg-[#FCFCFC] py-10 px-4 relative overflow-hidden">
      <div className="relative max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Decorative boxes inside container but visually out */}
        <div className="absolute -top-10 -right-4 sm:-top-10 sm:-right-4 lg:-top-10 lg:-right-4 z-0">
          {/* First black box */}
          <div className="bg-[#202020] w-[154px] h-[60px] sm:w-[211px] sm:h-[80px] xl:w-[530px] lg:w-[375px] lg:h-[85px]"></div>

          {/* Second black box, offset for layered effect */}
          <div className="bg-[#202020] -mt-3 ml-7 sm:ml-9 sm:-mt-4 lg:ml-[72px] lg:-mt-0 w-[126px] h-[30px] sm:w-[175px] sm:h-[40px] xl:w-[458px] lg:w-[303px] lg:h-[52px]"></div>
        </div>

        {/* Text Content */}
        <div className="relative pt-[85px] lg:pt-0 z-10">
          <h1
            className="font-britti-sans font-normal leading-tight max-w-2xl"
            style={{
              fontSize: 'clamp(1.75rem, 2.5vw + 1rem, 3.5rem)',
              lineHeight: '1.2',
            }}
          >
            Data stays in your hands: Unlike SaaS-based solutions, Tracer never exports data.
          </h1>
        </div>
      </div>

      {/* Full-width bottom gray line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-[#E8E8E8]">
        <div className="flex">
            <img src="/images/technology/foldericon.svg"/>
        </div>
      </div>
    </section>
  );
};

export default Datastays;
