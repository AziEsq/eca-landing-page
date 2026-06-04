import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative px-6 pt-20 pb-16 sm:px-10 lg:px-16 lg:pt-28 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
            <span>Get in touch</span>
            <span className="h-px flex-1 bg-rule" />
            <span className="font-mono tabular-nums text-emerald">§ 05</span>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-16 lg:mt-24 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-display text-[clamp(2rem,5.5vw,4.75rem)] leading-[1.05] tracking-[-0.02em] text-ink">
                Tell us what&apos;s slow, manual, or{" "}
                <span
                  className="italic text-emerald"
                  style={{ fontVariationSettings: '"SOFT" 100' }}
                >
                  invisible.
                </span>{" "}
                We&apos;ll tell you what&apos;s buildable.
              </h2>
            </div>

            <aside className="lg:col-span-4 lg:pt-4">
              <div className="border-t border-rule pt-8">
                <p className="text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                  Email
                </p>
                <a
                  href="mailto:info@emeraldcityautomation.com"
                  className="group mt-3 flex items-baseline justify-between gap-4 font-display text-xl text-ink transition-colors hover:text-emerald sm:text-2xl"
                >
                  <span>info@emeraldcityautomation.com</span>
                  <ArrowUpRight
                    size={20}
                    className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
