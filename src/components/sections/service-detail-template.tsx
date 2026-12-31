import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

import type { WebsiteService } from "@/data/website-services";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { JsonLd } from "@/components/seo/json-ld";
import { getServiceSchema } from "@/lib/structured-data";

type Props = {
  service: WebsiteService;
};

export function ServiceDetailTemplate({ service }: Props) {
  return (
    <main>
        <JsonLd
        data={getServiceSchema({
            title: service.title,
            shortDescription: service.shortDescription,
            slug: `https://clickboosteragency.com/services/website-development/${service.slug}`,
        })}
        />      {/* Hero */}
      <Section
        className="bg-[var(--color-surface)]"
        containerClassName="max-w-4xl text-center"
      >
        <div className="mb-5 flex justify-center">
          <Link
            href="/services/website-development"
            className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-pink)]"
          >
            Website Development <span className="mx-2">/</span>
            {service.title}
          </Link>
        </div>

        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
          Website Development
        </p>

        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[var(--color-primary)] sm:text-5xl">
          {service.title}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--color-text-secondary)] md:text-lg">
          {service.shortDescription}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/contact">
            Discuss Your Project
            <ArrowUpRight size={18} />
          </Button>

          <Button href="#deliverables" variant="outline">
            What&apos;s Included
            <ArrowRight size={17} />
          </Button>
        </div>
      </Section>

      {/* Introduction */}
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--color-primary)]">
            A Website Solution Built Around Your Business
          </h2>

          <p className="mt-6 text-base leading-8 text-[var(--color-text-secondary)]">
            {service.intro}
          </p>
        </div>
      </Section>

      {/* Ideal clients */}
      <Section background="surface">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
              Who It&apos;s For
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[var(--color-primary)]">
              Is This the Right Solution for You?
            </h2>

            <p className="mt-4 leading-8 text-[var(--color-text-secondary)]">
              This service may be suitable if your business
              has requirements like these:
            </p>
          </div>

          <ul className="space-y-4">
            {service.idealFor.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-[var(--color-pink)]"
                />
                <span className="text-sm leading-7 text-[var(--color-primary)]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Benefits */}
      <Section>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
            Key Benefits
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-[var(--color-primary)]">
            What This Solution Helps You Achieve
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {service.benefits.map((benefit, index) => (
            <div
              key={benefit}
              className="rounded-2xl border border-[var(--color-border)] p-6"
            >
              <span className="text-sm font-bold text-[var(--color-pink)]">
                0{index + 1}
              </span>

              <p className="mt-3 font-semibold leading-7 text-[var(--color-primary)]">
                {benefit}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Deliverables */}
      <Section id="deliverables" background="surface">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
              Project Scope
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[var(--color-primary)]">
              What We Can Include
            </h2>

            <p className="mt-4 leading-8 text-[var(--color-text-secondary)]">
              The final scope is agreed before the project
              starts. These are the typical deliverables
              we can plan for this service.
            </p>
          </div>

          <ul className="space-y-4">
            {service.deliverables.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-[var(--color-deep-blue)]"
                />
                <span className="text-sm leading-7 text-[var(--color-primary)]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* FAQs */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
              FAQs
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[var(--color-primary)]">
              Common Questions
            </h2>
          </div>

          <div className="space-y-3">
            {service.faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-[var(--color-border)] p-5 open:border-[var(--color-pink)]"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[var(--color-primary)]">
                  {faq.question}
                  <span className="text-xl text-[var(--color-pink)] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="dark">
        <div className="mx-auto max-w-3xl text-center">
          <MessageCircle
            size={32}
            className="mx-auto text-[var(--color-pink)]"
          />

          <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
            Let&apos;s Discuss Your {service.title} Project
          </h2>

          <p className="mt-5 leading-8 text-white/65">
            Tell us what you need. We&apos;ll understand your
            requirements and discuss the next steps.
          </p>

          <div className="mt-8">
            <Button href="/contact">
              Get a Project Consultation
              <ArrowUpRight size={18} />
            </Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
