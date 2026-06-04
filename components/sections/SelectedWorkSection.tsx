import {
  PrecinctMotif,
  BarsMotif,
  GridMotif,
  FlowMotif,
} from "@/components/visuals/WorkMotifs";
import { Reveal } from "@/components/shared/Reveal";

type Project = {
  num: string;
  tags: string;
  title: string;
  description: string;
  Motif: React.ComponentType<{ className?: string }>;
};

const PROJECTS: Project[] = [
  {
    num: "01",
    tags: "Data viz · Election infrastructure",
    title: "Election Data Visualization Platform",
    description:
      "Bulk-ingests official county and state election results, joins them to precinct-level geographies, and surfaces patterns invisible at the county level. Spans multiple states and election cycles.",
    Motif: PrecinctMotif,
  },
  {
    num: "02",
    tags: "Data viz · Campaign finance",
    title: "Campaign Finance Dashboard",
    description:
      "Pulls federal campaign finance data (FEC OpenFEC API) for a competitive race: candidate totals, itemized transactions, independent expenditures.",
    Motif: BarsMotif,
  },
  {
    num: "03",
    tags: "React app · Voter education",
    title: "Congressional Race Voter Guide",
    description:
      "Candidate comparison tool for a competitive congressional primary. Structured database backing a React frontend, filtering by issue position, multiple view modes, sourced citations for every claim.",
    Motif: GridMotif,
  },
  {
    num: "04",
    tags: "Automation · Legal ops",
    title: "Law Firm Client Intake Automation",
    description:
      "Intake form → workflow engine → auto-populated engagement documents from templates. Reduced intake-to-engagement-letter time substantially.",
    Motif: FlowMotif,
  },
];

export function SelectedWorkSection() {
  return (
    <section
      id="work"
      className="relative px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
            <span>Selected work</span>
            <span className="h-px flex-1 bg-rule" />
            <span className="font-mono tabular-nums text-emerald">§ 03</span>
          </div>
        </Reveal>

        <div className="mt-16 lg:mt-20">
          {PROJECTS.map((p) => (
            <article
              key={p.num}
              className="group grid grid-cols-1 gap-x-12 gap-y-6 border-t border-rule py-10 lg:grid-cols-12 lg:py-14"
            >
              <div className="lg:col-span-3">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-2xl tabular-nums text-ink-soft transition-colors group-hover:text-emerald">
                    {p.num}
                  </span>
                  <span className="block h-px w-6 bg-rule transition-all group-hover:w-16 group-hover:bg-emerald" />
                </div>
                <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                  {p.tags}
                </p>
              </div>

              <div className="lg:col-span-7">
                <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft">
                  {p.description}
                </p>
              </div>

              <div className="lg:col-span-2 lg:flex lg:items-start lg:justify-end">
                <p.Motif className="w-24 h-24 lg:w-28 lg:h-28" />
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 border-t border-rule pt-8 text-sm text-ink-soft">
          <a
            href="#contact"
            className="inline-flex items-center gap-1 text-ink transition-colors hover:text-emerald"
          >
            More projects on request →
          </a>
        </p>
      </div>
    </section>
  );
}
