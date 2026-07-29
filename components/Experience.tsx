import { experience } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-border py-28 px-6 md:px-16">
      <Reveal>
        <span className="font-mono text-sm uppercase tracking-[0.3em] text-accent">
          02 / Experience
        </span>
      </Reveal>

      <div className="mt-12 space-y-16">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.1}>
            <div className="grid gap-6 border-t border-border pt-8 md:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="text-2xl font-semibold">{job.company}</h3>
                <p className="mt-1 text-accent">{job.role}</p>
                <p className="mt-1 text-sm text-muted">{job.sub}</p>
                <p className="mt-4 font-mono text-sm text-muted">{job.period}</p>
              </div>
              <ul className="space-y-3">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
