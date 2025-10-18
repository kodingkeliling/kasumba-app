'use client';

import Navigation from '@/components/Navigation';

// Component wrapper for navigation
export function NavbarWrapper({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      {children}
    </>
  );
}
