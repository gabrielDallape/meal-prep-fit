import * as React from "react";
import { cn } from "@/lib/utils";

function Progress({
  value = 0,
  className,
  indicatorClassName,
  ...props
}: React.ComponentProps<"div"> & {
  value?: number;
  indicatorClassName?: string;
}) {
  return (
    <div
      className={cn(
        "bg-secondary relative h-2 w-full overflow-hidden rounded-full border",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "h-full rounded-full transition-all duration-500 ease-out",
          indicatorClassName
        )}
        style={{ width: `${Math.min(100, value)}%` }}
      />
    </div>
  );
}

export { Progress };
