import { useEffect, useState } from "react";
import { project } from "./project";

const paths = {
  sparkles: (
    <>
      <path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
      <path d="M20 2v4M18 4h4" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 7h16M4 17h16" />
      <circle cx="9" cy="7" r="2.5" fill="currentColor" />
      <circle cx="15" cy="17" r="2.5" fill="currentColor" />
    </>
  ),
  book: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  check: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="m7 12 3 3 7-7" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
};
function Icon({ name, className = "size-5" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
function Brand() {
  return (
    <a
      href="#top"
      className="flex items-center gap-2.5 font-bold tracking-tight text-xl"
      aria-label="ClearTab home"
    >
      <span className="grid size-9 place-items-center rounded-xl bg-indigo-600 text-white">
        <Icon name="grid" />
      </span>
      ClearTab<span className="-ml-2 text-indigo-600">.</span>
    </a>
  );
}
const nav = [
  ["About", "about"],
  ["Features", "features"],
  ["Project lead", "team"],
  ["Progress", "progress"],
];

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <div className="shell flex h-18 items-center justify-between">
        <Brand />

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {nav.map(([label, id]) => (
            <a key={id} className="nav-link" href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#progress"
          className="hidden rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600 md:block"
        >
          Follow progress
        </a>

        {/* Mobile toggle */}
        <button
          className="rounded-lg p-2 transition hover:bg-slate-100 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((prev) => !prev)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>

      {/* Mobile navigation */}
      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        inert={!open}
        className={`
          absolute top-full left-0 right-0
          border-b border-slate-200
          bg-white shadow-lg
          transition-all duration-300 ease-in-out
          motion-reduce:transition-none
          md:hidden
          ${open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none"
          }
        `}
      >
        <div className="shell grid gap-4 py-5">
          {nav.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="nav-link"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}

          <a
            href="#progress"
            onClick={() => setOpen(false)}
            className="rounded-full bg-slate-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-600"
          >
            Follow progress
          </a>
        </div>
      </nav>
    </header>
  );
}

const themes = [
  {
    name: "Lavender",
    bg: "bg-indigo-100",
    accent: "bg-indigo-600",
    light: "bg-indigo-50",
    text: "text-indigo-700",
  },
  {
    name: "Sage",
    bg: "bg-emerald-100",
    accent: "bg-emerald-600",
    light: "bg-emerald-50",
    text: "text-emerald-700",
  },
  {
    name: "Sand",
    bg: "bg-amber-100",
    accent: "bg-amber-600",
    light: "bg-amber-50",
    text: "text-amber-700",
  },
];
function DashboardPreview() {
  const [theme, setTheme] = useState(0);
  const t = themes[theme];
  return (
    <div className="relative hero-art min-w-0">
      <div className="glow" />
      <div className="relative rounded-[24px] border border-white bg-white/90 p-2 shadow-2xl shadow-indigo-200/70 sm:p-3">
        <div className="flex items-center gap-2 px-3 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <i className="size-2 rounded-full bg-rose-300 hover:bg-rose-500" />
            <i className="size-2 rounded-full bg-amber-300 hover:bg-yellow-500" />
            <i className="size-2 rounded-full bg-emerald-300 hover:bg-green-500" />
          </div>
          {/* <div className="mx-auto rounded-md bg-slate-100 px-6 py-1 text-[10px] text-slate-500">
            New tab · ClearTab
          </div> */}
          <input className="mx-auto rounded-md bg-slate-100 px-6 py-1 text-[10px] text-black" placeholder="New tab · ClearTab" />
        </div>
        <div
          className={`rounded-2xl p-4 transition-colors duration-500 sm:p-6 ${t.bg}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-600">
              Your personal space
            </span>
            <div className="flex gap-1.5" aria-label="Preview color theme">
              {themes.map((x, i) => (
                <button
                  key={x.name}
                  title={x.name}
                  aria-label={`${x.name} theme`}
                  aria-pressed={theme === i}
                  onClick={() => setTheme(i)}
                  className={`size-5 rounded-full border-2 border-white transition hover:scale-110 ${x.accent} ${theme === i ? "ring-2 ring-slate-500 ring-offset-1" : ""}`}
                />
              ))}
            </div>
          </div>
          <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
            Make today count.
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            A little space for what matters.
          </p>
          <input className="mt-5 w-full rounded-xl bg-white px-4 py-3 text-xs text-black shadow-sm" placeholder="⌕ &nbsp; Search the web" />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white p-3 sm:p-4">
              <Icon name="book" className={`size-5 ${t.text}`} />
              <p className="mt-3 text-xs font-bold">Daily journal</p>
              <p className="mt-1 text-[10px] text-slate-500">
                Capture a moment
              </p>
            </div>
            <div className="rounded-xl bg-white p-3 sm:p-4">
              <Icon name="check" className={`size-5 ${t.text}`} />
              <p className="mt-3 text-xs font-bold">My tasks</p>
              <p className="mt-1 text-[10px] text-slate-500">Stay on track</p>
            </div>
          </div>
          <div
            className={`mt-3 flex items-center gap-2 rounded-xl p-3 text-[11px] font-medium ${t.light} ${t.text}`}
          >
            <Icon name="sparkles" className="size-4" /> No promoted content.
            Just your space.
          </div>
        </div>
      </div>
      <div className="float-chip absolute -bottom-5 right-2 flex items-center gap-2 rounded-full border border-slate-100 bg-white px-4 py-3 text-xs font-semibold shadow-lg sm:-right-4">
        <span className="size-2 rounded-full bg-emerald-500" /> Ad-free start
        page
      </div>
      <p className="mt-8 text-center text-xs text-slate-500">
        Interactive concept preview · choose a color above
      </p>
    </div>
  );
}
function SectionTitle({ kicker, title, children }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="eyebrow">{kicker}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children && (
        <p className="mt-4 leading-relaxed text-slate-600">{children}</p>
      )}
    </div>
  );
}
export default function App() {
  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]");
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    nodes.forEach((n) => {
      n.classList.add("reveal");
      observer.observe(n);
    });
    return () => {
      observer.disconnect();
      nodes.forEach((n) => n.classList.remove("reveal", "visible"));
    };
  }, []);
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero overflow-hidden py-20 sm:py-28">
          <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <div className="hero-copy">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                <span className="size-2 rounded-full bg-indigo-500 motion-safe:animate-pulse" />{" "}
                Project 04 · In development
              </div>
              <h1 className="mt-6 text-[clamp(3.3rem,7vw,6rem)] font-bold leading-[.98] tracking-[-.07em]">
                Less noise.
                <br />
                More <span className="text-indigo-600">you.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600">
                Meet ClearTab. A clean, advertisement-free browser start page
                designed around your preferences, not promoted content.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="primary-button" href="#about">
                  Explore ClearTab <Icon name="arrow" />
                </a>
                <a className="secondary-button" href="#progress">
                  View progress
                </a>
              </div>
            </div>
            <DashboardPreview />
          </div>
        </section>
        <section
          id="about"
          className="section border-y border-slate-200 bg-white"
        >
          <div
            className="shell grid gap-8 md:grid-cols-2 md:gap-16"
            data-reveal
          >
            <SectionTitle
              kicker="01 / The idea"
              title="A browser space that belongs to you."
            />
            <div className="space-y-4 leading-relaxed text-slate-600">
              <p>
                Browser start pages can be crowded with advertising,
                recommendations and content you never asked for. ClearTab aims
                to replace that experience with a space you can control.
              </p>
              <p>
                Our goal is simple: remove unnecessary distractions and give
                users the freedom to personalize their browser home. Optional
                tools for daily organization make it useful without making it
                crowded.
              </p>
              <p className="border-l-2 border-indigo-400 pl-4 text-sm">
                ClearTab focuses on the browser start page, not blocking
                advertisements on third-party websites.
              </p>
            </div>
          </div>
        </section>
        <section id="features" className="section">
          <div className="shell">
            <div data-reveal>
              <SectionTitle
                kicker="02 / The vision"
                title="Less clutter. More possibilities."
              >
                A few thoughtful building blocks for a better browser
                experience. All features below are planned.
              </SectionTitle>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((f, i) => (
                <article
                  data-reveal
                  style={{ "--delay": `${(i % 3) * 85}ms` }}
                  key={f.title}
                  className={`feature-card ${i === 0 ? "lg:col-span-2" : ""}`}
                >
                  <div className="grid size-12 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon name={f.icon} className="size-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold tracking-tight">
                    {f.title}
                  </h3>
                  <p className="mt-2 max-w-lg leading-relaxed text-slate-600">
                    {f.description}
                  </p>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    {f.type} · Planned
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          id="team"
          className="section border-y border-slate-200 bg-white"
        >
          <div
            className="shell grid items-center gap-8 md:grid-cols-2"
            data-reveal
          >
            <SectionTitle
              kicker="03 / Behind the project"
              title="Meet the project lead."
            >
              The person responsible for ClearTab's direction, design and
              development.
            </SectionTitle>
            <div className="flex items-center gap-5 rounded-3xl border border-slate-200 bg-slate-50 p-7">
              <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-indigo-100 text-indigo-600">
                <Icon name="user" className="size-9" />
              </div>
              <div>
                <p className="eyebrow">{project.role}</p>
                <h3 className="mt-2 text-xl font-bold">{project.lead}</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Project planning & development
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="progress" className="section">
          <div className="shell">
            <div data-reveal>
              <SectionTitle
                kicker="04 / Development log"
                title="Where things stand."
              >
                Follow the project as it moves from concept to implementation.
              </SectionTitle>
            </div>
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.6fr]">
              <aside
                data-reveal
                className="rounded-3xl bg-slate-900 p-7 text-white sm:p-9"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-200">
                  <span className="size-2 rounded-full bg-indigo-300 motion-safe:animate-pulse" />{" "}
                  Current stage
                </div>
                <h3 className="mt-5 text-3xl font-bold tracking-tight">
                  {project.stage}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Defining the scope, feature concepts and project documentation
                  before implementation.
                </p>
                <p className="mt-8 border-t border-slate-700 pt-4 text-xs text-slate-400">
                  Last updated: {project.updated}
                </p>
              </aside>
              <div className="ml-2 border-l border-indigo-200 pl-7">
                {project.roadmap.map((u, i) => (
                  <article
                    data-reveal
                    style={{ "--delay": `${i * 90}ms` }}
                    className="relative pb-9 last:pb-0"
                    key={u.title}
                  >
                    <span
                      className={`absolute -left-8.75 top-1 size-3.5 rounded-full border-2 border-white ring-1 ring-indigo-300 ${u.status === "Planned" ? "bg-slate-300" : u.status === "Completed" ? "bg-emerald-500" : "bg-indigo-500"}`}
                    />
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="font-medium text-slate-500">
                        {u.date}
                      </span>
                      <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-700">
                        {u.status}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold">{u.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate-600">
                      {u.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="bg-indigo-600 py-14 text-white">
          <div
            className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"
            data-reveal
          >
            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                Good things take shape.
              </h2>
              <p className="mt-2 text-indigo-100">
                A cleaner browser experience, one step at a time.
              </p>
            </div>
            <a
              href="#top"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
            >
              Back to top ↑
            </a>
          </div>
        </section>
      </main>
      <footer className="bg-white py-8">
        <div className="shell flex flex-wrap items-center justify-between gap-4">
          <Brand />
          <p className="text-xs text-slate-500">
            © 2026 ClearTab · {project.id} · Independent project
          </p>
        </div>
      </footer>
    </>
  );
}
