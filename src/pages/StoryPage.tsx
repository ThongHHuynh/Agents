import ButtonLink from "../components/ButtonLink";
import PageHeader from "../components/PageHeader";

const values = [
  {
    title: "Engineering Excellence",
    description:
      "SensQ emphasizes rigorous system design, careful component selection, and practical validation before deployment. Robotics systems are tested against the physical workflow, facility constraints, and operating conditions they need to handle."
  },
  {
    title: "Customer-First",
    description:
      "Every project starts with the real needs of the facility and the teams operating inside it. Solutions are shaped around process requirements, safety expectations, maintainability, and the measurable outcomes the customer needs."
  },
  {
    title: "Open Innovation",
    description:
      "SensQ builds on open platforms like ROS 2 where they create flexibility, transparency, and long-term integration options. Open architecture helps teams avoid isolated systems that are difficult to inspect, extend, or support."
  },
  {
    title: "Practical Automation",
    description:
      "Automation work is focused on measurable operational improvement, not novelty for its own sake. SensQ prioritizes systems that reduce friction, improve consistency, and fit into the way industrial teams actually work."
  }
];

const approach = [
  {
    step: "01",
    title: "Assessment",
    description: "Understand the workflow, constraints, safety needs, and success criteria."
  },
  {
    step: "02",
    title: "Design",
    description: "Define the robot, software, sensing, controls, and operator experience."
  },
  {
    step: "03",
    title: "Integration",
    description: "Connect the system with facility equipment, processes, and team workflows."
  },
  {
    step: "04",
    title: "Support",
    description: "Refine operation, document the system, and support practical use after launch."
  }
];

export default function StoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="Building the Future of Industrial Automation"
        description="SensQ exists to help industrial teams move from automation ideas to robotics systems that can be evaluated, integrated, and operated with confidence."
      />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal-info">Mission</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-text-primary">Robotics built for real industrial work.</h2>
          </div>
          <div className="space-y-4 text-base leading-8 text-slate-600">
            <p>
              SensQ designs, integrates, and operates robotics systems for industrial teams that need practical automation across movement, inspection,
              production, and custom workflows.
            </p>
            <p>
              SensQ was founded to bridge the gap between robotics capability and the everyday operating needs of factories, warehouses, labs, and production
              environments. The work focuses on systems that can be understood by operators, maintained by teams, and measured against facility goals.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border-line bg-white/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal-info">Values</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-text-primary">Principles behind the work.</h2>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {values.map((value) => (
              <article key={value.title} className="card-hover rounded-md border border-border-line bg-white p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-text-primary">{value.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal-info">Approach</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-normal text-text-primary">A practical path from assessment to support.</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            SensQ works through a clear process: assess the facility need, design the right system, integrate it into operations, and support the team as the
            automation becomes part of daily work.
          </p>
        </div>
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {approach.map((item) => (
            <li key={item.step} className="card-hover rounded-md border border-border-line bg-white p-6 shadow-sm">
              <span className="text-sm font-semibold text-signal-info">{item.step}</span>
              <h3 className="mt-4 text-lg font-semibold text-text-primary">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-border-line bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-normal text-text-primary">Start a conversation about your automation goals</h2>
          <ButtonLink to="/contact">Contact SensQ</ButtonLink>
        </div>
      </section>
    </>
  );
}
