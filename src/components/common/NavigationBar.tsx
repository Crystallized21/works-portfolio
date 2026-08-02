import TextLogo from "@/components/TextLogo";

export const NavigationBar = () => {
  return (
    <div className="flex flex-row items-center px-8 gap-4 mb-4">
      <TextLogo/>

      <span
        aria-hidden="true"
        className="text-6xl leading-none select-none"
      >
        /
      </span>
    </div>
  );
};