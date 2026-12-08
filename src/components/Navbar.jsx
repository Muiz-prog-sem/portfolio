import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { profile } from "../data.js";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/#education", label: "Education" },
  { to: "/#skills", label: "Skills" },
  { to: "/#stack", label: "Stack" },
  { to: "/#experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
];

const linkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition ${
    isActive ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="text-lg font-extrabold tracking-tight text-white">
          {profile.name}<span className="text-indigo-400">.</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) =>
            l.to.includes("#") ? (
              <Link key={l.to} to={l.to} className="rounded-full px-4 py-2 text-sm font-medium text-slate-400 transition hover:text-white">
                {l.label}
              </Link>
            ) : (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink>
            )
          )}
          <a href={`mailto:${profile.email}`} className="ml-3 rounded-full bg-indigo-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400">
            Contact
          </a>
        </div>

        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="rounded-lg p-2 text-slate-300 hover:bg-white/10 md:hidden">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 border-t border-white/5 px-6 pb-4 pt-2 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-slate-300 hover:bg-white/5 hover:text-white">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
