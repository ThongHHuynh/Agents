import { Lightbulb, Settings2, Users, Wrench } from "lucide-react";
import ButtonLink from "../components/ButtonLink";
import PageHeader from "../components/PageHeader";

const values = [
  { title: "Engineering excellence", text: "Design decisions are grounded in the actual robot, facility, sensor, and operator workflow.", icon: Settings2 },
  { title: "Customer-first scope", text: "Projects start with the work to be automated, not a generic robot pitch.", icon: Users },
  { title: "Open integration", text: "ROS, web dashboards, hardware interfaces, and facility systems can be connected where useful.", icon: Wrench },
  { title: "Practical innovation", text: "New capabilities are evaluated through prototypes, pilots, and measurable operator feedback.", icon: Lightbulb }
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="SensQ builds robotics systems around practical automation problems."
        description="The company focus is robotics and automation: mobile platforms, inspection workflows, factory robots, and custom integration for teams moving toward real deployments."
      />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="card-hover rounded-md border border-border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold">Mission</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              SensQ helps teams evaluate and build robotics automation that is understandable, operable, and tied to the constraints of warehouses, factories, labs, and production workflows.
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              The work spans robot software, sensor context, operator interfaces, and integration with equipment or processes already in place.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <article key={value.title} className="card-hover rounded-md border border-border-line bg-white p-5 shadow-soft">
                  <Icon className="h-6 w-6 text-signal-info" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{value.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="card-hover rounded-md border border-border-line bg-white p-8 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal-info">How SensQ works</p>
          <h2 className="mt-3 text-2xl font-semibold">Start with a workflow, then shape the system.</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {["Define the task and facility constraints.", "Prototype the robot, sensor, or UI workflow.", "Use pilot feedback to decide the next build step."].map((item) => (
              <div key={item} className="rounded-md bg-field p-4 text-sm font-medium text-slate-700">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-6">
            <ButtonLink to="/contact">Talk to SensQ</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
