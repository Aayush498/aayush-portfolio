import { projects } from "@/lib/data";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="cyber-grid relative border-b border-cyan-500/15 py-28 px-6 md:px-16 overflow-hidden">
      <Reveal>
        <div className="flex items-center gap-3 font-mono text-sm uppercase tracking-[0.3em] text-accent">
          <span>03 / Featured Data Projects & Architecture</span>
          <span className="h-[1px] flex-1 bg-gradient-to-r from-accent/40 to-transparent" />
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
