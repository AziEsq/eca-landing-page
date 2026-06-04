import { PrecinctVignette } from "@/components/visuals/PrecinctVignette";
import { Reveal } from "@/components/shared/Reveal";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          {/* Eyebrow */}
          <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
            <span>What we do</span>
            <span className="h-px flex-1 bg-rule" />
            <span className="font-mono tabular-nums text-emerald">§ 02</span>
          </div>

          {/* Section headline */}
          <h2 className="mt-12 max-w-5xl font-display text-[clamp(2rem,5vw,4.25rem)] leading-[1.05] tracking-[-0.02em] text-ink">
            Harnessing AI to turn data into decisions and tasks into{" "}
            <span
              className="italic"
              style={{ fontVariationSettings: '"SOFT" 100' }}
            >
              systems.
            </span>
          </h2>
        </Reveal>

        {/* Pillar 01 */}
        <div className="mt-20 border-t border-rule pt-12 lg:mt-28 lg:pt-16">
          <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-1">
              <span className="font-mono text-sm tabular-nums text-emerald">
                01
              </span>
            </div>
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl leading-snug text-ink sm:text-3xl">
                Maps, dashboards, and other ways to see your data — from
                public records to your own client database.
              </h3>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">
                We build tools that enable decisions grounded in data.
              </p>
              <p className="mt-8 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                Precinct-level election platforms · FEC campaign finance
                dashboards · Litigation Data
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:items-start lg:justify-end">
              <PrecinctVignette className="w-full max-w-[280px]" />
            </div>
          </div>
        </div>

        {/* Pillar 02 */}
        <div className="mt-16 border-t border-rule pt-12 lg:mt-20 lg:pt-16">
          <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-1">
              <span className="font-mono text-sm tabular-nums text-emerald">
                02
              </span>
            </div>
            <div className="lg:col-span-11">
              <h3 className="max-w-3xl font-display text-2xl leading-snug text-ink sm:text-3xl">
                Automation for the work between the work.
              </h3>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-soft">
                We build the systems that allow you to focus on your job and
                not the minutia of running the back office.
              </p>
              <p className="mt-8 max-w-3xl text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                Intake → engagement letter pipelines · LLM-powered document
                drafting · Custom internal apps
              </p>
            </div>
          </div>
        </div>

        {/* Closing line */}
        <p className="mt-20 max-w-3xl border-t border-rule pt-8 text-sm leading-relaxed text-ink-soft lg:mt-28">
          We speak legalese and can direct the new digital precinct captains.
        </p>
      </div>
    </section>
  );
}
