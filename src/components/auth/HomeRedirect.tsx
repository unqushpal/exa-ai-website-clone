"use client";

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface HomeRedirectProps {
  children: React.ReactNode;
}

export function HomeRedirect({ children }: HomeRedirectProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  // Temporarily disabled redirect for development - uncomment to enable
  // useEffect(() => {
  //   if (!isLoading && isAuthenticated) {
  //     router.push('/dashboard');
  //   }
  // }, [isAuthenticated, isLoading, router]);

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--color-primary)]"></div>
      </div>
    );
  }

  // Don't render children if authenticated (will redirect)
  if (isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}