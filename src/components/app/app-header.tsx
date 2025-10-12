"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import React from "react";

export const AppHeader: React.FC<{ onSearch?: (q: string) => void }>= ({ onSearch }) => {
  const [q, setQ] = React.useState("");
  const initials = "LS"; // LearnSphere
  const router = useRouter();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur">
      <div className="container flex items-center gap-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-[var(--color-primary)]" />
          <span className="font-semibold">LearnSphere</span>
        </Link>
        <div className="mx-auto w-full max-w-2xl">
          <div className="flex items-center gap-2 rounded-xl border bg-white px-3 py-2">
            <Search className="h-5 w-5 text-[var(--color-light-gray)]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onSearch?.(q);
                }
              }}
              placeholder="Search your library..."
              className="w-full bg-transparent outline-none placeholder:text-[var(--color-light-gray)]"
            />
          </div>
        </div>
        <button
          onClick={() => router.push("/notes")}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-off-white)] text-sm font-semibold"
          title="My Study Hub"
        >
          {initials}
        </button>
      </div>
    </header>
  );
};