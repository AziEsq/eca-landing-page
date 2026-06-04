export function Footer() {
  return (
    <footer className="px-6 pb-12 pt-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl border-t border-rule pt-8">
        <div className="flex flex-col gap-3 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-base text-ink">
            Emerald City Automation
          </p>
          <a
            href="mailto:info@emeraldcityautomation.com"
            className="transition-colors hover:text-emerald"
          >
            info@emeraldcityautomation.com
          </a>
          <p className="text-xs uppercase tracking-[0.22em]">
            © 2026 · Skokie, IL
          </p>
        </div>
      </div>
    </footer>
  );
}
