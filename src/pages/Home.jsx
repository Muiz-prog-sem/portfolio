import { Link } from "react-router-dom";
import Section from "../components/Section.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { profile, education, skills, stack, experience, projects } from "../data.js";

export default function Home() {
  const GitHubIcon = stack[10].icon;

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-24 sm:pt-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Open to opportunities
        </span>
        <h1 className="mt-6 text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-7xl">
          Hi, I'm <span className="bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">{profile.name}</span>.
          <br />{profile.role}.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-400">{profile.tagline}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/projects" className="rounded-full bg-indigo-500 px-7 py-3 font-semibold text-white transition hover:bg-indigo-400">View projects</Link>
          <a href={`mailto:${profile.email}`} className="rounded-full border border-white/15 px-7 py-3 font-semibold text-white transition hover:bg-white/10">Get in touch</a>
          <a href={profile.socials[0].href} target="_blank" className="rounded-full border border-white/15 px-7 py-3 font-semibold text-white transition hover:bg-white/10"><GitHubIcon size={24}></GitHubIcon></a>
        </div>
      </section>

      {/* Education */}
      <Section id="education" eyebrow="Background" title="Education">
        <ol className="relative space-y-8 border-l border-white/10 pl-8">
          {education.map((e) => (
            <li key={`${e.school}-${e.period}`} className="relative">
              <span className="absolute -left-[39px] top-1.5 h-3 w-3 rounded-full bg-indigo-400 ring-4 ring-slate-950" />
              <p className="text-sm text-indigo-300">{e.period}</p>
              <h3 className="text-xl font-semibold text-white">{e.degree}</h3>
              <p className="text-slate-400">{e.school}</p>
              <p className="mt-1 text-sm text-slate-500">{e.note}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Skills */}
      <Section id="skills" eyebrow="What I do" title="Skills">
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((g) => (
            <div key={g.group} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="mb-4 font-semibold text-white">{g.group}</h3>
              <ul className="space-y-2">
                {g.items.map((i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />{i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Stack */}
      <Section id="stack" eyebrow="Tools of the trade" title="Tech stack">
        <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max py-5 animate-marquee gap-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[...stack, ...stack].map((s, i) => (
              <div
                key={i}
                className="flex w-28 shrink-0 flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-5 transition hover:-translate-y-1 hover:border-indigo-400/50"
              >
                <s.icon size={36} style={{ color: s.color }} />
                <span className="text-xs font-medium text-slate-300">{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Work Experience */}
      <Section id="experience" eyebrow="Contribution" title="Work Experience">
        <ol className="relative space-y-12 border-l border-white/10 pl-8">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span className="absolute -left-[39px] top-1.5 h-3 w-3 rounded-full bg-indigo-400 ring-4 ring-slate-950" />
              <p className="text-sm text-indigo-300">{job.period}</p>
              <h3 className="text-xl font-semibold text-white">{job.position}</h3>
              <p className="text-slate-400">{job.company}</p>

              <ul className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-white/5 p-6">
                {job.details.map((d) => (
                  <li key={d} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    {d}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      {/* Featured projects */}
      <Section id="projects" eyebrow="Selected work" title="Featured projects">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
        <Link to="/projects" className="mt-10 inline-block font-semibold text-indigo-400 transition hover:text-indigo-300">All projects →</Link>
      </Section>
    </>
  );
}
