import Section from "../components/Section.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data.js";

export default function Projects() {
  return (
    <Section eyebrow="Portfolio" title="Projects">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  );
}
