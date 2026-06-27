import ButtonLink from "../components/ButtonLink";
import PageHeader from "../components/PageHeader";

type Solution = {
  name: string;
  description: string;
  capabilities: string[];
  useCases: string[];
  pattern: "routes" | "vision" | "arm" | "integration";
};

const solutions: Solution[] = [
  {
    name: "Autonomous Mobile Robot Platform",
    description: "Indoor autonomous mobile robot for warehouse and factory environments.",
    capabilities: ["Autonomous navigation", "Obstacle avoidance", "Path planning", "ROS 2 based with SLAM and Nav2 integration"],
    useCases: ["Material transport", "Inventory movement", "Inter-station delivery"],
    pattern: "routes"
  },
  {
    name: "AI Vision Inspection System",
    description: "Camera-based quality inspection using computer vision and AI.",
    capabilities: ["Defect detection", "Dimensional measurement", "Surface analysis", "Multiple camera types and lighting configurations"],
    useCases: ["Manufacturing QC", "Assembly verification", "Incoming goods inspection"],
    pattern: "vision"
  },
  {
    name: "Factory Automation Robot",
    description: "Robotic arms and integration for production line automation.",
    capabilities: ["Pick-and-place", "Assembly", "Packaging and palletizing", "Existing conveyor and PLC system integration"],
    useCases: ["High-mix manufacturing", "Repetitive tasks", "Hazardous environments"],
    pattern: "arm"
  },
  {
    name: "Custom Robotics Integration",
    description: "Tailored robotics solutions designed for unique facility requirements.",
    capabilities: ["System design", "Prototyping", "Legacy equipment integration", "Concept through deployment and support"],
    useCases: ["Non-standard workflows", "Hybrid manual-automated lines"],
    pattern: "integration"
  }
];

function AccentPanel({ name, pattern }: Pick<Solution, "name" | "pattern">) {
  return (
    <div className="relative min-h-64 overflow-hidden rounded-md border border-border-line bg-field p-6">
      <div className="absolute inset-0 map-grid opacity-70" aria-hidden="true" />
      <svg className="relative h-full min-h-52 w-full text-sidebar" viewBox="0 0 360 240" fill="none" role="img" aria-label={`${name} illustration`}>
        {pattern === "routes" && (
          <>
            <path d="M56 176C96 96 156 196 196 116S272 52 312 76" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
            <circle cx="56" cy="176" r="17" fill="white" stroke="currentColor" strokeWidth="6" />
            <circle cx="196" cy="116" r="17" fill="white" stroke="currentColor" strokeWidth="6" />
            <rect x="266" y="42" width="52" height="52" rx="10" fill="white" stroke="currentColor" strokeWidth="6" />
          </>
        )}
        {pattern === "vision" && (
          <>
            <rect x="72" y="62" width="216" height="128" rx="16" fill="white" stroke="currentColor" strokeWidth="6" />
            <circle cx="180" cy="126" r="38" stroke="currentColor" strokeWidth="8" />
            <path d="M124 126h28M208 126h28M180 70v28M180 154v28" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          </>
        )}
        {pattern === "arm" && (
          <>
            <path d="M82 184h92M118 184v-42l54-46 50 34 48-62" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="118" cy="142" r="22" fill="white" stroke="currentColor" strokeWidth="6" />
            <circle cx="222" cy="130" r="20" fill="white" stroke="currentColor" strokeWidth="6" />
            <path d="m270 68 28 22M266 70l26-26" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
          </>
        )}
        {pattern === "integration" && (
          <>
            <rect x="58" y="76" width="74" height="74" rx="14" fill="white" stroke="currentColor" strokeWidth="6" />
            <rect x="228" y="76" width="74" height="74" rx="14" fill="white" stroke="currentColor" strokeWidth="6" />
            <circle cx="180" cy="114" r="34" fill="white" stroke="currentColor" strokeWidth="6" />
            <path d="M132 114h14M214 114h14M180 148v34M152 182h56" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Robotics Solutions for Every Stage of Production"
        description="SensQ provides robotics product categories for material movement, AI vision inspection, production line automation, and custom robotics integration."
      />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        {solutions.map((solution, index) => {
          const isEven = (index + 1) % 2 === 0;

          return (
            <article key={solution.name} className="border-b border-border-line py-12 first:pt-0 last:border-b-0">
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.82fr)] lg:items-center">
                <div className={isEven ? "lg:order-2" : undefined}>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal-info">Product Category</p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-normal text-text-primary">{solution.name}</h2>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{solution.description}</p>

                  <div className="mt-7 grid gap-6 md:grid-cols-2">
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-text-primary">Capabilities</h3>
                      <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-700">
                        {solution.capabilities.map((capability) => (
                          <li key={capability} className="card-hover rounded-md border border-border-line bg-white px-3 py-2 shadow-sm">
                            {capability}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-text-primary">Use Cases</h3>
                      <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-700">
                        {solution.useCases.map((useCase) => (
                          <li key={useCase} className="rounded-md bg-field px-3 py-2">
                            {useCase}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className={isEven ? "lg:order-1" : undefined}>
                  <AccentPanel name={solution.name} pattern={solution.pattern} />
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="border-t border-border-line bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-normal text-text-primary">Discuss your project with us</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Share the production stage, workflow, and integration needs behind your robotics project.
            </p>
          </div>
          <ButtonLink to="/contact">Contact SensQ</ButtonLink>
        </div>
      </section>
    </>
  );
}
