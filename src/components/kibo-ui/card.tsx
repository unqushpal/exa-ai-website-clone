import * as React from "react";
import { cn } from "@/lib/utils";

export const KiboCard = ({ className, ...props }: React.ComponentProps<"div">) => {
  return (
    <div className={cn("bg-white rounded-lg shadow-md border p-4", className)} {...props} />
  );
};

export const KiboCardHeader = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div className={cn("mb-2", className)} {...props} />
);

export const KiboCardBody = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div className={cn("text-sm text-gray-700", className)} {...props} />
);

export const KiboCardFooter = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div className={cn("mt-3 flex items-center justify-end", className)} {...props} />
);

export default KiboCard;
