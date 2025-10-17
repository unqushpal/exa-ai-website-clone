import React from 'react';
import { cn } from '@/lib/utils';

interface LeftSidebarProps {
  activeMode: 'read' | 'ai' | 'quiz' | 'revise' | 'library' | 'settings';
  onModeChange?: (mode: 'read' | 'ai' | 'quiz' | 'revise' | 'library' | 'settings') => void;
}

export function LeftSidebar({ activeMode, onModeChange }: LeftSidebarProps) {
  const navItems = [
    { icon: '📖', label: 'Read', mode: 'read' },
    { icon: '🤖', label: 'AI', mode: 'ai' },
    { icon: '📝', label: 'Quiz', mode: 'quiz' },
    { icon: '🔄', label: 'Revise', mode: 'revise' },
    { icon: '📚', label: 'My Library', mode: 'library' },
    { icon: '⚙️', label: 'Settings', mode: 'settings' },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-[72px] bg-[var(--color-sidebar-bg)] border-r border-[var(--color-divider)] flex flex-col items-center py-4 z-10">
      {/* Logo */}
      <div className="mb-8">
        <div className="flex items-center justify-center w-7 h-7 bg-[var(--color-primary)] rounded-lg">
          <span className="text-white font-bold text-sm">LS</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col items-center space-y-4 w-full flex-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => {
              if (onModeChange) {
                onModeChange(item.mode as 'read' | 'ai' | 'quiz' | 'revise' | 'library' | 'settings');
              }
            }}
            className={cn(
              "flex flex-col items-center justify-center w-full relative group transition-all duration-150 ease-out",
              activeMode === item.mode ? "text-[var(--color-primary)]" : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            )}
          >
            {/* Active state background */}
            {activeMode === item.mode && (
              <div className="absolute inset-0 bg-[var(--color-primary)] opacity-10 rounded-lg" />
            )}

            {/* Icon container */}
            <div className={cn(
              "flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-150 ease-out",
              activeMode === item.mode
                ? "bg-[var(--color-primary)] text-white"
                : "group-hover:bg-[var(--color-secondary-bg)] text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)]"
            )}>
              <span className="text-xl">{item.icon}</span>
            </div>

            {/* Label */}
            <span className="text-[11px] mt-1 font-medium text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)]">
              {item.label}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default LeftSidebar;