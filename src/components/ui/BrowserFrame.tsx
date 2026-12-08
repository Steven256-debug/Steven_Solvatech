import { cn } from "@/lib/utils";

function host(url?: string) {
  if (!url) return null;
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/**
 * Minimal browser window around a product screenshot: neutral traffic lights that
 * take on their colors when the parent `group` is hovered, and the real domain.
 */
export function BrowserFrame({ url, className, children }: { url?: string; className?: string; children: React.ReactNode }) {
  const domain = host(url);
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[14px] border border-[var(--frame-border)] bg-[var(--frame-bg)] shadow-[0_1px_2px_var(--shadow-c)]",
        className
      )}
    >
      <div className="flex items-center gap-3 h-8 px-3 border-b border-[var(--frame-border)] bg-[var(--frame-bar)]" aria-hidden="true">
        <span className="flex gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--frame-dot)] transition-colors duration-300 group-hover:bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--frame-dot)] transition-colors duration-300 delay-[40ms] group-hover:bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--frame-dot)] transition-colors duration-300 delay-[80ms] group-hover:bg-[#28c840]" />
        </span>
        {domain && (
          <span className="mx-auto min-w-0 max-w-[65%] truncate rounded-md px-3 py-[3px] text-[10.5px] mono text-[var(--color-muted)] bg-[var(--frame-url)]">
            {domain}
          </span>
        )}
        <span className="w-[42px] shrink-0" />
      </div>
      {children}
    </div>
  );
}
