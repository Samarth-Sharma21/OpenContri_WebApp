'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/header';

// Pages where the global header should NOT appear
const noHeaderRoutes = ['/compose', '/auth'];

export function ConditionalHeader() {
  const pathname = usePathname();

  // Check if current path starts with any of the no-header routes
  const shouldHideHeader = noHeaderRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (shouldHideHeader) {
    return null;
  }

  return <Header />;
}
