import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="relative min-h-[100svh] grid place-items-center overflow-hidden px-6">
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
      <div className="glow-orb w-[500px] h-[500px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40" aria-hidden="true" />
      <div className="relative text-center">
        <p className="eyebrow mb-6">Error 404</p>
        <h1 className="text-[clamp(5rem,20vw,12rem)] font-light tracking-[-0.06em] leading-none text-[var(--color-ink)] mx-auto max-w-none">
          4<span className="text-accent-sheen">0</span>4
        </h1>
        <p className="text-[var(--color-muted)] mt-4 mb-10 mx-auto">This route isn&apos;t part of the system.</p>
        <Link href="/" className="btn-pill">
          Return home
        </Link>
      </div>
    </main>
  );
}
