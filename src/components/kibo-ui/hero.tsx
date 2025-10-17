import * as React from "react";
import { KiboButton } from "./button";

export const KiboHero = ({ title, subtitle, children }: { title?: string; subtitle?: string; children?: React.ReactNode }) => {
  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted">
    <div className="container mx-auto px-4 text-center">
    <h1 className="text-4xl font-extrabold mb-4 text-foreground">{title ?? "Build with Exa"}</h1>
    <p className="text-lg text-muted-foreground mb-6">{subtitle ?? "Modern UI powered by Kibo-style components"}</p>
        <div className="flex items-center justify-center gap-3">
          <KiboButton variant="default">Get started</KiboButton>
          <KiboButton variant="ghost">Learn more</KiboButton>
        </div>
        {children}
      </div>
    </section>
  );
};

export default KiboHero;
