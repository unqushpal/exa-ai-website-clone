"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, User, BookOpen, LogOut, Bot, FileText, RotateCcw, StickyNote } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export const AppHeader: React.FC = () => {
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
  <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
  <div className="container flex items-center gap-4 py-3">
  <Link href="/dashboard" className="flex items-center gap-2">
  <div className="h-8 w-8 rounded-md bg-primary" />
  <span className="font-semibold">LearnSphere</span>
  </Link>

  {/* Navigation Items */}
  <nav className="mx-auto flex items-center gap-8">
  {[
  { label: "AI Tutor", href: "/workspace", icon: Bot },
  { label: "MCQs", href: "/practice", icon: FileText },
  { label: "Revisor", href: "/notes", icon: RotateCcw },
  { label: "Notes", href: "/notes", icon: StickyNote },
  ].map((item) => (
  <Link
  key={item.label}
  href={item.href}
  className="flex items-center gap-2 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
  >
  {React.createElement(item.icon, { className: "w-5 h-5" })}
  <span className="font-medium">{item.label}</span>
  </Link>
  ))}
  </nav>
        
        {/* Theme Toggle */}
        <ThemeToggle />

        {/* User Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
        <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-accent transition-colors"
        >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
            {user?.initials || "U"}
            </div>
            <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
          </button>
          
          {showDropdown && (
          <div className="absolute right-0 mt-2 w-48 bg-popover border rounded-lg shadow-lg py-1 z-50">
          <div className="px-4 py-2 border-b">
          <p className="text-sm font-medium text-popover-foreground">{user?.name}</p>
          <p className="text-xs text-muted-foreground">{user?.email}</p>
          </div>

          <button
          onClick={handleMyNotes}
          className="w-full flex items-center gap-3 px-4 py-2 text-sm text-popover-foreground hover:bg-accent transition-colors"
          >
          <BookOpen className="h-4 w-4" />
          My Notes
          </button>

          <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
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