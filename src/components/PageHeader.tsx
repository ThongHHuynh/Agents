type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8 lg:pt-16">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal-info">{eyebrow}</p>
      <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-normal text-text-primary sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">{description}</p>
    </section>
  );
}
