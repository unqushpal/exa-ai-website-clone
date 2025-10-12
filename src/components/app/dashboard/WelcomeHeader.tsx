import React from 'react';

interface WelcomeHeaderProps {
  userName: string;
}

export const WelcomeHeader: React.FC<WelcomeHeaderProps> = ({ userName }) => {
  return (
    <div className="space-y-1">
      <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-black)]">
        Welcome back, {userName}!
      </h1>
      <p className="text-base sm:text-lg text-[var(--color-medium-gray)]">
        Let's make some progress today.
      </p>
    </div>
  );
};