'use client';

import React from 'react';

const Layer: React.FC = () => {
  const layers = [
    {
      id: '001',
      title: 'Extraction Layer',
      description:
        'Linux-based connectors written in Rust extract information straight from the operating system OS. With the newest technologies such as eBPF, we ensure very low overhead at 2% while keeping extreme speed. OS-level connection ensures deeper visibility compared to application-connectors.',
      additionalInfo:
        'Unprecedented information gathering while bypassing terrible logging and incomplete information',
    },
    {
      id: '002',
      title: 'Filter Layers',
      description:
        'Science-specific information about the tools, frameworks, and files are automatically recognised and extracted. The filter takes into account the deep technical and scientific information required for actionable insights compared to generic observability outputs',
      additionalInfo:
        'Filter focused on science-specific pipeline information, differing from other observability solutions',
    },
    {
      id: '003',
      title: 'Transformation Layer',
      description:
        'Extracted and filtered information is transformed into Open Telemetry format, the latest standard for observability practices. Pioneering an approach called "synthetic log generation", Tracer creates logs where there was nothing before.',
      additionalInfo:
        'Synthetic log generation in OTel format for ultimate flexibility and understanding',
    },
    {
      id: '004',
      title: 'Insights Layer',
      description:
        'We implement AI and other predictive technologies on top of the generated information for fast error resolution, cost reduction, and speed improvements. This layer consists of different applications on top of our data lake of pipeline information for all levels across the enterprise, for scientist, engineers and executives.',
      additionalInfo:
        'Information turned into insights for all layers of the organisation',
    },
  ];

  return (
    <section className="bg-[#202020] py-16 text-white">
      <div className="max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm sm:text-base uppercase font-chakra-petch mb-10">
          _Four layers to make this happen
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 relative">
          {/* Left Column – Vertical line image */}
          <div className="relative hidden lg:block">
            <img
              src="/images/technology/layerline.svg"
              alt="Layer diagram"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Mobile image for smaller screens */}
          <div className="relative block lg:hidden mb-12">
            <img
              src="/images/technology/moblayerline.svg"
              alt="Layer diagram"
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Right Column – Layer details */}
          <div className="flex flex-col gap-[160px] lg:gap-40 2xl:gap-70 ">
            {layers.map((layer) => (
              <div key={layer.id}>
                <p className="text-sm sm:text-base uppercase font-chakra-petch mb-3">
                  Layer {layer.id}
                </p>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-normal mb-4 font-britti-sans">
                  {layer.title}
                </h3>
                <p className="text-[16px] font-normal  sm:text-lg mb-6 max-w-xl">
                  {layer.description}
                </p>
                <div className="relative border border-[#3f3f3f] p-4 max-w-lg">
                  <p className="text-sm sm:text-base">{layer.additionalInfo}</p>

                  {/* Decorative shapes (adjusted for responsiveness) */}
                  <div className="bg-white absolute -bottom-5 right-0  w-[70%] h-5"></div>
                  <div className="bg-white absolute -bottom-2 left-0 w-full h-2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Layer;
