import { Reveal } from "@/components/shared/Reveal";

const SPECS: { label: string; value: string }[] = [
  { label: "Operator", value: "Azi Lifsics" },
  { label: "Background", value: "Attorney · 2025 Mayoral Candidate" },
  { label: "Engagements", value: "Short, deliverable-focused" },
  { label: "Handoff", value: "Documented. Yours to run." },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
            <span>How we work</span>
            <span className="h-px flex-1 bg-rule" />
            <span className="font-mono tabular-nums text-emerald">§ 04</span>
          </div>

          <h2 className="mt-12 max-w-4xl font-display text-[clamp(2rem,5vw,4.25rem)] leading-[1.05] tracking-[-0.02em] text-ink">
            Built by someone who&apos;s lived{" "}
            <span
              className="italic text-emerald"
              style={{ fontVariationSettings: '"SOFT" 100' }}
            >
              inside the data.
            </span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-12 lg:mt-20 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <dl className="border-t border-rule">
              {SPECS.map((s) => (
                <div
                  key={s.label}
                  className="grid grid-cols-3 gap-4 border-b border-rule py-4"
                >
                  <dt className="col-span-1 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                    {s.label}
                  </dt>
                  <dd className="col-span-2 text-sm leading-relaxed text-ink">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>

          {/* Prose */}
          <div className="space-y-6 lg:col-span-8">
            <p className="text-lg leading-relaxed text-ink">
              Emerald City Automation is run by an attorney who has also run
              for mayor and worked with candidates and campaigns at the
              federal, state, and local levels. We&apos;ve lived the data our
              clients need. Whether it&apos;s voter files and precinct returns
              or case dockets and intake spreadsheets, we know why that data
              is important to you.
            </p>
            <p className="text-lg leading-relaxed text-ink-soft">
              We work in short, deliverable-focused engagements. A working
              prototype in weeks, not a six-month consulting roadmap. We
              integrate with the stack you already use, document everything we
              build, and hand it over so your team can run it without us. The
              goal is a system that supercharges how you already work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
