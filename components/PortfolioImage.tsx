'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Terminal } from 'lucide-react';

interface PortfolioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function PortfolioImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: PortfolioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-surface-elevated via-surface-card to-surface text-subtle select-none overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(rgba(34, 211, 238, 0.25) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
          aria-hidden="true"
        />
        <Terminal className="w-7 h-7 text-accent-cyan mb-2 relative z-10" aria-hidden="true" />
        {fallbackTitle ? (
          <span className="font-label text-xs text-subtle relative z-10 px-4 text-center">
            {fallbackTitle}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 900px"
        className="object-cover"
        referrerPolicy="no-referrer"
        priority={priority}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
