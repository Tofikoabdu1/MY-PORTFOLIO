'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface SiteHeaderProps {
  activeSection?: 'work' | 'about' | 'skills' | 'contact';
}

export function SiteHeader({ activeSection }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Work', href: '/#work', key: 'work' as const },
    { label: 'About', href: '/#about', key: 'about' as const },
    { label: 'Skills', href: '/skills', key: 'skills' as const },
    { label: 'Contact', href: '/#contact', key: 'contact' as const },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/85 backdrop-blur-md border-b border-outline">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Title */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-sm px-1 py-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
        >
          <span
            className="w-2.5 h-2.5 rounded-sm bg-gradient-to-tr from-accent-cyan to-accent-teal shrink-0"
            aria-hidden="true"
          />
          <span className="font-title text-[16px] font-medium tracking-tight text-on-surface">
            Tofik Abdulkerim
          </span>
        </Link>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`text-[13px] leading-[20px] whitespace-nowrap shrink-0 transition-colors duration-150 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright rounded-sm px-1 py-0.5 ${
                  isActive
                    ? 'text-on-surface font-medium'
                    : 'text-subtle hover:text-on-surface'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-1.5 min-h-[36px] sm:min-h-[38px] rounded-md bg-surface-card border border-outline hover:border-outline-hover font-label text-[12px] text-on-surface whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-available opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-status-available" />
            </span>
            <span className="hidden sm:inline">Available for work</span>
            <span className="sm:hidden">Available</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-card border border-outline text-on-surface hover:border-outline-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Nav Drawer */}
      {mobileMenuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline bg-surface-card px-4 py-3 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2.5 px-2 rounded text-[15px] transition-colors ${
                activeSection === item.key
                  ? 'text-on-surface font-medium bg-surface-elevated'
                  : 'text-subtle hover:text-on-surface'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
