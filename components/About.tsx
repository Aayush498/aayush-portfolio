import { about, skillGroups, education } from "@/lib/data";
import Reveal from "./Reveal";
import Marquee from "./Marquee";
import PhotoFrame from "./PhotoFrame";

export default function About() {
  const allSkills = skillGroups.flatMap((g) => g.skills);

  return (
    <section id="about" className="border-b border-border py-28 px-6 md:px-16">
      <Reveal>
        <span className="font-mono text-sm uppercase tracking-[0.3em] text-accent">01 / About</span>
      </Reveal>

      <div className="mt-12 grid gap-16 md:grid-cols-[minmax(0,320px)_1fr]">
        <PhotoFrame />

        <div className="flex flex-col gap-10">
          <Reveal delay={0.1}>
            <p className="text-2xl leading-relaxed text-foreground md:text-3xl">{about}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Education</h3>
              <p className="mt-3 text-lg font-medium">{education.school}</p>
              <p className="mt-1 text-muted">{education.degree}</p>
              <div className="mt-4 flex justify-between font-mono text-sm text-muted">
                <span>{education.period}</span>
                <span className="text-accent">GPA {education.gpa}</span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4">
                {skillGroups.map((group) => (
                  <div key={group.label}>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-muted">
                      {group.label}
                    </h4>
                    <p className="mt-2 text-sm text-foreground">{group.skills.join(", ")}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-16">
        <Marquee items={allSkills} />
      </div>
    </section>
  );
}
