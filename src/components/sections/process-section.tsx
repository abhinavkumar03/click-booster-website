import {
  MessageSquareText,
  ClipboardList,
  Palette,
  Rocket,
} from "lucide-react";

import { Section } from "@/components/ui/section";

const steps = [
  {
    number: "01",
    title: "Discover",
    icon: MessageSquareText,
    description:
      "We discuss your business, requirements, target audience, challenges and goals.",
  },
  {
    number: "02",
    title: "Plan",
    icon: ClipboardList,
    description:
      "We define the scope, recommend a suitable solution, and align on timelines and deliverables.",
  },
  {
    number: "03",
    title: "Create",
    icon: Palette,
    description:
      "Our team works on the design, development or marketing execution based on the agreed plan.",
  },
  {
    number: "04",
    title: "Launch & Improve",
    icon: Rocket,
    description:
      "We review the work with you, complete the agreed launch and discuss ongoing improvements.",
  },
];

export function ProcessSection() {
  return (
    <Section background="surface">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
          How We Work
        </p>

        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-4xl">
          A Clear Process. From Idea to Execution.
        </h2>

        <p className="mt-5 leading-8 text-[var(--color-text-secondary)]">
          Every successful project starts with understanding.
          Here is how we turn your requirements into a working
          digital solution.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <article key={step.number} className="relative">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[var(--color-pink)] shadow-[var(--shadow-card)]">
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                <span className="text-3xl font-extrabold text-slate-200">
                  {step.number}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[var(--color-primary)]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                {step.description}
              </p>

              {index !== steps.length - 1 && (
                <div className="absolute right-0 top-7 hidden h-px w-8 translate-x-1/2 bg-[var(--color-border)] lg:block" />
              )}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
