import Image from "next/image";

const PersonalizedDemo = () => {
  return (
    <section>
      <div className="mx-auto max-w-[1440px]">
        <div className="pt-16">
          <div className="px-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat
            temporibus minima consectetur quaerat aut, dicta ut rem, fuga id,
            debitis ducimus error labore eligendi explicabo ad laudantium vero
            adipisci placeat?
          </div>
          <div className="relative h-[200px] w-full xl:h-[316px]">
            <Image
              src="/images/platform/demo-car.png"
              alt="demo-car"
              layout="fill"
              objectFit="cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalizedDemo;
