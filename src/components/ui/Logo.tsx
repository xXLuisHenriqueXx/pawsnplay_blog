import { PawPrint } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex flex-row items-center gap-x-1.5 text-background">
      <PawPrint
        className="size-4 fill-background transition-transform duration-250 ease-out group-hover/logo:-rotate-12 group-hover/logo:scale-110 motion-reduce:transition-none"
        aria-hidden="true"
      />
      <span className="font-bold text-base">Paws n' Play</span>
    </div>
  );
};

export default Logo;
