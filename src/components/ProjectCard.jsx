import { Link } from "react-router-dom";

export default function ProjectCard({ project: p }) {
  return (
    <Link
      to={`/projects/${p.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:bg-white/[0.08]"
    >
      <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${p.gradient}`}>
        {p.images && (
          <img
            src={p.images[0]}
            alt={p.title}
            loading="lazy"
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
          <span>{p.role}</span><span>{p.year}</span>
        </div>
        <h3 className="text-xl font-semibold text-white">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">{t}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}