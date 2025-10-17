"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const KiboContextMenu = ({ children, ...props }: React.ComponentProps<"div">) => {
  return (
    <div data-kibo-context-menu {...props}>
      {children}
    </div>
  );
};

export const KiboContextMenuItem = ({ className, children, ...props }: React.ComponentProps<"div">) => (
  <div role="menuitem" className={cn("px-2 py-1 text-sm hover:bg-gray-100", className)} {...props}>
    {children}
  </div>
);

export default KiboContextMenu;
