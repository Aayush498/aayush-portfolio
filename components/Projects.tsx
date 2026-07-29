import { projects } from "@/lib/data";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="border-b border-border py-28 px-6 md:px-16">
      <Reveal>
        <span className="font-mono text-sm uppercase tracking-[0.3em] text-accent">
          03 / Projects
        </span>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
