import { ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative isolate px-6 pt-16 pb-20 sm:px-10 lg:px-16 lg:pt-24 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="eca-rise eca-rise-1 flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
          <span>Skokie, IL · Est. 2022</span>
          <span className="h-px flex-1 bg-rule" />
          <span className="font-mono tabular-nums text-emerald">§ 01</span>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-16 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="eca-rise eca-rise-2 font-display text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] tracking-[-0.025em] text-ink">
              The data is yours.
              <br />
              The advantage is{" "}
              <span className="relative inline-block">
                <span
                  className="italic text-emerald"
                  style={{ fontVariationSettings: '"SOFT" 100' }}
                >
                  built
                </span>
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-[3px] w-full bg-brass"
                />
              </span>
              <span className="text-ink-soft">.</span>
            </h1>

            <div className="eca-rise eca-rise-3 mt-12 flex flex-wrap items-center gap-x-4 gap-y-4">
              <a
                href="https://calendar.app.google/9qhMv9GB4LAquwtx6"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3.5 text-sm font-medium tracking-wide text-cream transition hover:bg-emerald-deep"
              >
                Book a call
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium tracking-wide text-ink transition hover:border-ink hover:bg-ink hover:text-cream"
              >
                See selected work
              </a>
            </div>
          </div>

          <aside className="eca-rise eca-rise-2 lg:col-span-4 lg:pt-6">
            <div className="border-l border-rule pl-6 lg:pl-8">
              <p className="font-display text-xl leading-snug text-ink sm:text-2xl">
                Emerald City Automation builds the maps, dashboards, and
                systems that turn your data into decisions. For campaigns that
                need to know their voters and firms that can&apos;t afford to
                slow.
              </p>

              <dl className="mt-10 space-y-5 text-[13px] leading-relaxed">
                <div className="flex justify-between gap-6 border-b border-rule pb-4">
                  <dt className="text-ink-soft">Practice</dt>
                  <dd className="text-right font-medium text-ink">
                    Data viz · AI · Automation
                  </dd>
                </div>
                <div className="flex justify-between gap-6 border-b border-rule pb-4">
                  <dt className="text-ink-soft">Clients</dt>
                  <dd className="text-right font-medium text-ink">
                    Law firms · Campaigns · Back Office
                  </dd>
                </div>
                <div className="flex justify-between gap-6">
                  <dt className="text-ink-soft">Status</dt>
                  <dd className="flex items-center gap-2 text-right font-medium text-ink">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-bright opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-bright" />
                    </span>
                    Accepting projects
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>

      <div className="eca-rise eca-rise-4 mx-auto mt-24 max-w-7xl lg:mt-36">
        <div className="flex items-end justify-between gap-8 border-t border-rule pt-6">
          <p className="max-w-md text-[13px] leading-relaxed text-ink-soft">
            Custom data visualization, AI integration, and workflow automation
            for law firms and political organizations.
          </p>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-ink-soft sm:block">
            Scroll ↓
          </p>
        </div>
      </div>
    </section>
  );
}
