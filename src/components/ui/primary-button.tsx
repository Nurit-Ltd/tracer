const PrimaryButton = ({ title }: { title: string }) => {
  return (
    <button className="font-britti-sans text-foreground flex h-[49px] w-full cursor-pointer items-center justify-center bg-[#E8E8E8] px-8 py-3 text-base font-normal hover:bg-[#E8E8E8]/80 sm:w-auto">
      {title}
    </button>
  );
};

export default PrimaryButton;
