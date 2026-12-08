import { PawPrint } from "lucide-react";
import LottieIcon from "../ui/LottieIcon";

const Empty = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-y-2 w-full h-120 border-2 border-dashed border-foreground-secondary/25 rounded-4xl text-foreground-secondary">
      <LottieIcon
        name="tail-wag"
        className="size-12"
        loop
        fallback={<PawPrint className="size-8" aria-hidden="true" />}
      />
      <p className="font-medium text-foreground">No matching essentials found</p>
      <p className="text-sm text-foreground-secondary">
        Try another search term or switch categories.
      </p>
    </div>
  );
};

export default Empty;
