interface SiteFooterProps {
  rightNote?: string;
}

export function SiteFooter({ rightNote }: SiteFooterProps) {
  return (
    <footer className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8 border-t border-outline flex flex-col md:flex-row items-center justify-between gap-4">
      <span className="font-label text-[11px] tracking-[0.5px] text-subtle text-center md:text-left">
        © 2026 TOFIK ABDULKERIM · OBSIDIAN GRID
      </span>
      <span className="font-label text-[11px] tracking-[0.5px] text-subtle text-center md:text-right">
        {rightNote ?? 'KEYS: [W] WORK · [C] COPY EMAIL'}
      </span>
    </footer>
  );
}
