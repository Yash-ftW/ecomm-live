import { cn } from "@/lib/utils";
import Spinner from "./Spinner";

const PageLoader = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex h-screen items-center justify-center", className)}>
      <Spinner />
    </div>
  );
};

export default PageLoader;
