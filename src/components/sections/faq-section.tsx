import { Section } from "@/components/ui/section";

const faqs = [
  {
    question: "What services does Click Booster provide?",
    answer:
      "We provide website development, web and app development, Meta advertising, search engine optimization, social media management, and video and creative editing.",
  },
  {
    question: "How do I get started with a project?",
    answer:
      "Start by contacting us with a brief description of your business and requirements. We will discuss your goals, understand the scope and recommend suitable next steps.",
  },
  {
    question: "How much does a website or digital marketing project cost?",
    answer:
      "Pricing depends on the project scope, features, complexity and deliverables. After understanding your requirements, we can provide a suitable proposal and quotation.",
  },
  {
    question: "How long does website development take?",
    answer:
      "The timeline depends on the number of pages, functionality, content readiness and feedback cycles. We will share an estimated timeline after reviewing your requirements.",
  },
  {
    question: "Can I choose only one service?",
    answer:
      "Yes. You can hire us for an individual service such as website development, SEO or advertising. You do not need to purchase a complete package.",
  },
  {
    question: "Do you provide support after a website is launched?",
    answer:
      "Post-launch support and maintenance can be discussed based on your requirements. The scope, duration and associated costs will be included in the agreed proposal.",
  },
];

export function FaqSection() {
  return (
    <Section id="faq" background="surface">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
            Frequently Asked Questions
          </p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-4xl">
            Questions? We&apos;ve Got Answers.
          </h2>

          <p className="mt-5 leading-8 text-[var(--color-text-secondary)]">
            Here are some common questions about working
            with Click Booster.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-[var(--color-border)] bg-white p-5 open:border-[var(--color-pink)] sm:p-6"
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-[var(--color-primary)]">
                <span>{faq.question}</span>

                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface)] text-lg text-[var(--color-pink)] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>

              <p className="mt-4 pr-8 text-sm leading-7 text-[var(--color-text-secondary)]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
