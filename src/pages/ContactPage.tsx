import { type FormEvent, useState } from "react";
import PageHeader from "../components/PageHeader";

type FormData = {
  name: string;
  company: string;
  email: string;
  phone: string;
  productInterest: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialFormData: FormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  productInterest: "",
  message: ""
};

const productOptions = [
  "Autonomous Mobile Robot Platform",
  "AI Vision Inspection System",
  "Factory Automation Robot",
  "Custom Robotics Integration",
  "Other"
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validateForm(data: FormData) {
    const nextErrors: FormErrors = {};

    if (!data.name.trim()) {
      nextErrors.name = "Name is required";
    }

    if (!data.company.trim()) {
      nextErrors.company = "Company is required";
    }

    if (!data.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!emailPattern.test(data.email)) {
      nextErrors.email = "Please enter a valid email";
    }

    if (!data.productInterest) {
      nextErrors.productInterest = "Product interest is required";
    }

    if (!data.message.trim()) {
      nextErrors.message = "Message is required";
    }

    return nextErrors;
  }

  function updateField(field: keyof FormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const { [field]: _fieldError, ...remainingErrors } = current;
      return remainingErrors;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    console.log(formData);
    setSubmitted(true);
  }

  function resetForm() {
    setFormData(initialFormData);
    setErrors({});
    setSubmitted(false);
  }

  const inputClassName = (field: keyof FormData) =>
    `h-10 w-full rounded-md border bg-field px-3 text-sm focus:border-signal-info focus:outline-none ${
      errors[field] ? "border-red-600" : "border-border-line"
    }`;

  const textareaClassName = `min-h-24 rounded-md border bg-field px-3 py-2 text-sm focus:border-signal-info focus:outline-none ${
    errors.message ? "border-red-600" : "border-border-line"
  }`;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let us discuss your automation project"
        description="Share the workflow, product category, or integration challenge you are considering, and the SensQ team will follow up with practical next steps."
      />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.48fr)]">
          <div className="card-hover rounded-md border border-border-line bg-white p-6 shadow-soft sm:p-8">
            {submitted ? (
              <div className="rounded-md border border-border-line bg-field p-6">
                <h2 className="text-2xl font-semibold text-text-primary">Thank you! We will be in touch shortly.</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Your project note has been received. Send another message if you have more context to add.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 h-10 rounded-md bg-sidebar px-4 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid gap-5">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-semibold text-text-primary">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    className={inputClassName("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    required
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-xs text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="company" className="mb-1 block text-sm font-semibold text-text-primary">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={(event) => updateField("company", event.target.value)}
                    className={inputClassName("company")}
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? "company-error" : undefined}
                    required
                  />
                  {errors.company && (
                    <p id="company-error" className="mt-1 text-xs text-red-600">
                      {errors.company}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="mb-1 block text-sm font-semibold text-text-primary">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      className={inputClassName("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      required
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-1 block text-sm font-semibold text-text-primary">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(event) => updateField("phone", event.target.value)}
                      className={inputClassName("phone")}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="productInterest" className="mb-1 block text-sm font-semibold text-text-primary">
                    Product Interest
                  </label>
                  <select
                    id="productInterest"
                    name="productInterest"
                    value={formData.productInterest}
                    onChange={(event) => updateField("productInterest", event.target.value)}
                    className={inputClassName("productInterest")}
                    aria-invalid={Boolean(errors.productInterest)}
                    aria-describedby={errors.productInterest ? "product-interest-error" : undefined}
                    required
                  >
                    <option value="" disabled>
                      Select a product category
                    </option>
                    {productOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.productInterest && (
                    <p id="product-interest-error" className="mt-1 text-xs text-red-600">
                      {errors.productInterest}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="mb-1 block text-sm font-semibold text-text-primary">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    className={`${textareaClassName} w-full resize-y`}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    required
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1 text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button type="submit" className="h-10 w-full rounded-md bg-sidebar font-semibold text-white transition hover:bg-slate-700">
                  Submit
                </button>
              </form>
            )}
          </div>

          <aside className="card-hover rounded-md border border-border-line bg-white p-6 shadow-soft sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal-info">Contact Details</p>
            <h2 className="mt-3 text-2xl font-semibold text-text-primary">Start with a short project note.</h2>
            <div className="mt-6 grid gap-5 text-sm leading-6 text-slate-600">
              <div>
                <p className="font-semibold text-text-primary">Email</p>
                <a href="mailto:contact@sensq.com" className="text-signal-info transition hover:text-text-primary hover:underline">
                  contact@sensq.com
                </a>
              </div>
              <p>
                We review project inquiries and respond shortly with any follow-up questions about workflow, environment, scope, and timing.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
