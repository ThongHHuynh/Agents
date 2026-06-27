import ButtonLink from "../components/ButtonLink";
import PageHeader from "../components/PageHeader";
import { products } from "../data/products";

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Robotics products for mobile work, inspection, automation, and integration."
        description="SensQ focuses on product categories that can be adapted to real facilities without fabricated claims or one-size-fits-all promises."
      />
      <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-16 sm:px-6 md:grid-cols-2 lg:px-8">
        {products.map((product) => {
          const Icon = product.icon;
          return (
            <article key={product.name} className="card-hover rounded-md border border-border-line bg-white p-6 shadow-soft">
              <Icon className="h-7 w-7 text-signal-info" aria-hidden="true" />
              <h2 className="mt-5 text-2xl font-semibold">{product.name}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{product.description}</p>
              <ul className="mt-5 grid gap-2 text-sm text-slate-700">
                {product.capabilities.map((capability) => (
                  <li key={capability} className="rounded-md bg-field px-3 py-2">
                    {capability}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="card-hover rounded-md border border-border-line bg-white p-8 shadow-soft">
          <h2 className="text-2xl font-semibold">Need a fit check?</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            A short project conversation can identify whether mobile robotics, vision, fixed automation, or custom integration is the right starting point.
          </p>
          <div className="mt-5">
            <ButtonLink to="/contact">Start a project conversation</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
