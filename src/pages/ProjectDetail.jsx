import { Link, useParams } from "react-router-dom";
import { projects } from "../data.js";

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);

  if (!p) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="text-3xl font-bold text-white">Project not found</h1>
        <Link to="/projects" className="mt-6 inline-block text-indigo-400">← Back to projects</Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-5xl px-6 py-16">
      <Link to="/projects" className="text-sm text-slate-400 transition hover:text-white">← All projects</Link>

      <div className={`mt-6 aspect-video overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br sm:aspect-[21/9] ${p.gradient}`}>
        {p.images && <img src={p.images[0]} alt={p.title} className="h-full w-full object-cover object-top" />}
      </div>

      <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
        <span>{p.role}</span><span>•</span><span>{p.year}</span>
      </div>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{p.title}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-400">{p.description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">{t}</span>
        ))}
      </div>

      {p.features?.length > 0 && (
        <section className="mt-20">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-indigo-400">What it does</p>
          <h2 className="mb-12 text-3xl font-bold tracking-tight text-white">Core functionalities</h2>

          <div className="space-y-16">
            {p.features.map((f, i) => (
              <div
                key={f.title}
                className={`flex flex-col items-center gap-8 md:flex-row md:gap-12 ${i % 2 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 md:w-3/5">
                  {f.image && <img src={f.image} alt={f.title} loading="lazy" className="w-full object-cover object-top" />}
                </div>
                <div className="md:w-2/5">
                  <span className="text-sm font-semibold text-indigo-400">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1 text-2xl font-semibold text-white">{f.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-400">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}