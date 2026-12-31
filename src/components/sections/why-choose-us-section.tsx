import {
  Target,
  Layers3,
  MessageCircle,
  TrendingUp,
} from "lucide-react";

import { Section } from "@/components/ui/section";

const benefits = [
  {
    icon: Target,
    title: "Solutions Built Around Your Goals",
    description:
      "We start by understanding your business, audience and objectives before recommending the right digital solution.",
  },
  {
    icon: Layers3,
    title: "Multiple Services, One Partner",
    description:
      "Website development, advertising, SEO and creative services work together under one coordinated approach.",
  },
  {
    icon: MessageCircle,
    title: "Clear Communication",
    description:
      "Stay informed about project progress, deliverables and next steps through straightforward communication.",
  },
  {
    icon: TrendingUp,
    title: "Focused on Business Outcomes",
    description:
      "We consider usability, visibility, enquiries and long-term growth when planning digital solutions.",
  },
];

export function WhyChooseUsSection() {
  return (
    <Section id="about">
      <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
            Why Click Booster
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[var(--color-primary)] sm:text-4xl">
            More Than a Service Provider. A Partner in Your Digital Growth.
          </h2>

          <p className="mt-5 leading-8 text-[var(--color-text-secondary)]">
            Digital growth is not about using every available
            tool. It is about choosing the right solutions for
            your business and executing them with purpose.
          </p>

          <p className="mt-4 leading-8 text-[var(--color-text-secondary)]">
            Our approach brings strategy, technology and
            creativity together to help you build a stronger
            digital foundation.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="rounded-2xl border border-[var(--color-border)] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-surface)] text-[var(--color-pink)]">
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <p className="mt-5 text-xs font-semibold text-[var(--color-pink)]">
                  0{index + 1}
                </p>

                <h3 className="mt-2 text-lg font-bold text-[var(--color-primary)]">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
