import { achievements } from "@/lib/data";
import Reveal from "./Reveal";
import Counter from "./Counter";

export default function Achievements() {
  return (
    <section id="achievements" className="border-b border-border py-28 px-6 md:px-16">
      <Reveal>
        <span className="font-mono text-sm uppercase tracking-[0.3em] text-accent">
          04 / Achievements
        </span>
      </Reveal>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {achievements.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.1}>
            <div className="border-t border-border pt-6">
              <p className="text-6xl font-bold tracking-tighter text-accent md:text-7xl">
                <Counter value={item.value} suffix={item.suffix} />
              </p>
              <p className="mt-4 text-muted">{item.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
