"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ChevronDown, User, BookOpen, LogOut } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

export const AppHeader: React.FC<{ onSearch?: (q: string) => void }> = ({ onSearch }) => {
  const [q, setQ] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { user, logout } = useAuth();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
  };

  const handleMyNotes = () => {
    router.push("/notes");
    setShowDropdown(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur">
      <div className="container flex items-center gap-4 py-3">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-[var(--color-primary)]" />
          <span className="font-semibold">LearnSphere</span>
        </Link>
        
        <div className="mx-auto w-full max-w-2xl">
          <div className="flex items-center gap-3 rounded-xl border bg-white px-4 py-2.5 shadow-sm focus-within:ring-2 focus-within:ring-[var(--color-primary)]/20 focus-within:border-[var(--color-primary)]">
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
              className="w-full bg-transparent outline-none placeholder:text-[var(--color-light-gray)] text-[var(--color-black)]"
            />
          </div>
        </div>
        
        {/* User Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[var(--color-off-white)] transition-colors"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-semibold text-white">
              {user?.initials || "U"}
            </div>
            <ChevronDown className={`h-4 w-4 text-[var(--color-medium-gray)] transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
          </button>
          
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg py-1 z-50">
              <div className="px-4 py-2 border-b">
                <p className="text-sm font-medium text-[var(--color-black)]">{user?.name}</p>
                <p className="text-xs text-[var(--color-medium-gray)]">{user?.email}</p>
              </div>
              
              <button
                onClick={handleMyNotes}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-off-white)] transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                My Notes
              </button>
              
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};