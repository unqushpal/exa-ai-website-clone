"use client";
import React from "react";
import { useRouter } from "next/navigation";

export const LoginAuth: React.FC = () => {
  const [tab, setTab] = React.useState<"login" | "signup">("login");
  const router = useRouter();

  return (
    <div className="min-h-[calc(100dvh-0px)] flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-col items-center">
          <div className="mb-3 h-10 w-10 rounded-md bg-[var(--color-primary)]" />
          <h2 className="text-xl font-semibold">LearnSphere</h2>
        </div>
        <div className="mb-6 flex gap-6 border-b">
          <button
            className={`pb-3 text-sm font-medium ${
              tab === "login"
                ? "text-black border-b-2 border-[var(--color-primary)]"
                : "text-[var(--color-light-gray)]"
            }`}
            onClick={() => setTab("login")}
          >
            Login
          </button>
          <button
            className={`pb-3 text-sm font-medium ${
              tab === "signup"
                ? "text-black border-b-2 border-[var(--color-primary)]"
                : "text-[var(--color-light-gray)]"
            }`}
            onClick={() => setTab("signup")}
          >
            Sign Up
          </button>
        </div>

        {tab === "login" ? (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              router.push("/dashboard");
            }}
          >
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <input
                type="password"
                autoComplete="off"
                className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                placeholder="••••••••"
                required
              />
            </div>
            <button
              type="submit"
              className="mt-2 w-full rounded-md bg-[var(--color-primary)] px-4 py-2 font-semibold text-white transition hover:opacity-90"
            >
              Login
            </button>
          </form>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              router.push("/dashboard");
            }}
          >
            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <input
                type="text"
                className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                placeholder="Your name"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <input
                type="password"
                autoComplete="off"
                className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                placeholder="Create a password"
                required
              />
            </div>
            <button
              type="submit"
              className="mt-2 w-full rounded-md bg-[var(--color-primary)] px-4 py-2 font-semibold text-white transition hover:opacity-90"
            >
              Create Account
            </button>
          </form>
        )}
      </div>
    </div>
  );
};