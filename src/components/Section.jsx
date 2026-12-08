export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16">
      {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-indigo-400">{eyebrow}</p>}
      <h2 className="mb-10 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {children}
    </section>
  );
}
