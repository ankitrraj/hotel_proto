'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

export const Navigation: React.FC = () => {
  const pathname = usePathname();
  
  const links = [
    { href: '/', label: 'Home', icon: '🏠' },
    { href: '/hotel', label: 'Hotel', icon: '🛏️' },
    { href: '/restaurant', label: 'Restaurant', icon: '🍽️' },
    { href: '/admin', label: 'Admin', icon: '📊' },
  ];
  
  return (
    <nav className="sticky top-0 z-50 bg-[var(--dark-maroon)] text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold hover:text-[var(--gold-accent)] transition-colors">
            Milan Hotel & Restaurant
          </Link>
          
          <div className="flex gap-2 md:gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-all touch-target ${
                  pathname === link.href
                    ? 'bg-[var(--primary-red)] text-[var(--gold-accent)]'
                    : 'hover:bg-[var(--primary-red)]'
                }`}
              >
                <span className="text-lg">{link.icon}</span>
                <span className="hidden sm:inline text-sm font-medium">{link.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
