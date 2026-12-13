'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { CONTACT_EMAIL } from '@/lib/portfolio-data';

interface SiteFooterProps {
  rightNote?: string;
}

export function SiteFooter({ rightNote }: SiteFooterProps) {
  const router = useRouter();
  const [toastVisible, setToastVisible] = useState(false);
  const timerRef = useRef<number | null>(null);

  const showCopyToast = useCallback(() => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(CONTACT_EMAIL).catch(() => {});
    }
    setToastVisible(true);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  }, []);

  useEffect(() => {
    const onCopyEvent = () => showCopyToast();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'c' || e.key === 'C') {
        showCopyToast();
      } else if (e.key === 'w' || e.key === 'W') {
        const workEl = document.getElementById('work');
        if (workEl) {
          workEl.scrollIntoView({ behavior: 'smooth' });
        } else {
          router.push('/#work');
        }
      }
    };

    window.addEventListener('portfolio:copy-email', onCopyEvent);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('portfolio:copy-email', onCopyEvent);
      window.removeEventListener('keydown', onKeyDown);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [router, showCopyToast]);

  return (
    <>
      <footer className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8 border-t border-outline flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-label text-[11px] tracking-[0.5px] text-subtle text-center md:text-left">
          © 2026 TOFIK ABDULKERIM · OBSIDIAN GRID
        </span>
        <span className="font-label text-[11px] tracking-[0.5px] text-subtle text-center md:text-right">
          {rightNote ?? 'KEYS: [W] WORK · [C] COPY EMAIL'}
        </span>
      </footer>

      {toastVisible ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-surface-elevated border border-outline-hover shadow-lg font-label text-[12px] text-on-surface"
        >
          <Check className="w-4 h-4 text-status-available shrink-0" aria-hidden="true" />
          <span>Copied {CONTACT_EMAIL}</span>
        </div>
      ) : null}
    </>
  );
}
