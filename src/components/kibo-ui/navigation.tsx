"use client";

import Link from "next/link";
import * as React from "react";
import { KiboButton } from "./button";
import { cn } from "@/lib/utils";

export const KiboNavigation = () => {
  return (
    <header className="w-full bg-white border-b">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link href="/" className="font-semibold text-lg">Exa</Link>
        <nav className="hidden md:flex gap-4 items-center">
          <Link href="/pricing" className="text-sm text-gray-700">Pricing</Link>
          <Link href="/engineering" className="text-sm text-gray-700">Engineering</Link>
          <KiboButton variant="ghost" size="md">Contact sales</KiboButton>
          <KiboButton variant="default" size="md">Sign up</KiboButton>
        </nav>
      </div>
    </header>
  );
};

export default KiboNavigation;
