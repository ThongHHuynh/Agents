import { Link } from "react-router-dom";

const values = [
  {
    title: "Precision Engineering",
    description: "Robotics systems designed around controlled movement, clear sensing, and repeatable industrial workflows.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="3" />
        <path d="M24 7v7M24 34v7M7 24h7M34 24h7M12 12l5 5M31 31l5 5M36 12l-5 5M17 31l-5 5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  },
  {
    title: "Reliable Performance",
    description: "Interfaces and automation plans emphasize visibility, operational readiness, and stable day-to-day use.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" aria-hidden="true">
        <path d="M24 6 39 12v11c0 9-6 16-15 19C15 39 9 32 9 23V12l15-6Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <path d="m17 24 5 5 10-11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: "Custom Solutions",
    description: "Systems can be tailored for unique facilities, legacy equipment, and workflows that require specific integration.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" aria-hidden="true">
        <path d="m30 8 10 10-6 6-4-4-14 14-8 2 2-8 14-14-4-4 6-6Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <path d="m16 34 6 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  },
  {
    title: "AI-Powered Intelligence",
    description: "Vision and automation workflows can connect sensing, review, and operator feedback to AI-assisted decisions.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" aria-hidden="true">
        <path d="M11 37V25M24 37V11M37 37V18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M8 37h32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="11" cy="20" r="4" stroke="currentColor" strokeWidth="3" />
        <circle cx="24" cy="11" r="4" stroke="currentColor" strokeWidth="3" />
        <circle cx="37" cy="18" r="4" stroke="currentColor" strokeWidth="3" />
      </svg>
    )
  }
];

const solutions = [
  {
    name: "Autonomous Mobile Robot Platform",
    description: "Indoor AMR platform for warehouses and factories."
  },
  {
    name: "AI Vision Inspection System",
    description: "Camera-based quality inspection powered by AI."
  },
  {
    name: "Factory Automation Robot",
    description: "Robotic arms and integration for production lines."
  },
  {
    name: "Custom Robotics Integration",
    description: "Tailored robotics solutions for unique workflows."
  }
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border-line bg-page">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.92),rgba(247,248,251,0.72)),linear-gradient(90deg,rgba(17,24,39,0.08)_1px,transparent_1px),linear-gradient(rgba(17,24,39,0.08)_1px,transparent_1px)] bg-[size:auto,48px_48px,48px_48px]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal-info">SensQ Robotics</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-semibold tracking-normal text-text-primary sm:text-6xl">
            Intelligent Robotics for Modern Industry
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            SensQ helps industrial teams evaluate, integrate, and operate robotics systems for movement, inspection, production, and custom automation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="inline-flex h-10 items-center justify-center rounded-md bg-sidebar px-5 text-sm font-semibold text-white transition hover:bg-slate-700">
              Request a Demo
            </Link>
            <Link
              to="/solutions"
              className="inline-flex h-10 items-center justify-center rounded-md border border-border-line bg-white px-5 text-sm font-semibold text-text-primary transition hover:border-slate-400"
            >
              Explore Solutions
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <article key={value.title} className="card-hover rounded-md border border-border-line bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-field text-signal-info">{value.icon}</div>
              <h2 className="mt-5 text-lg font-semibold text-text-primary">{value.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border-line bg-white/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal-info">Product Categories</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-normal text-text-primary">Our Solutions</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Four focused robotics categories for facilities planning automation across material movement, inspection, production, and integration.
            </p>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {solutions.map((solution) => (
              <article key={solution.name} className="card-hover rounded-md border border-border-line bg-white p-7 shadow-sm">
                <h3 className="text-xl font-semibold text-text-primary">{solution.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{solution.description}</p>
                <Link to="/solutions" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-signal-info transition hover:text-text-primary">
                  Learn more
                  <span aria-hidden="true">-&gt;</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sidebar">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-normal text-white">Ready to automate your operations?</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">Discuss the robotics category, workflow, and integration path that fits your facility.</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex h-10 items-center justify-center rounded-md border border-white bg-white px-5 text-sm font-semibold text-sidebar transition hover:bg-slate-100"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
