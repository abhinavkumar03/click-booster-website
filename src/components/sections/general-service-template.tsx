import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { getServiceSchema } from "@/lib/structured-data";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Target,
  Layers3,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { OtherService } from "@/data/other-services";

export function GeneralServiceTemplate({
  service,
}: {
  service: OtherService;
}) {
  return (
    <>
      <JsonLd
        data={getServiceSchema({
            title: service.title,
            shortDescription: service.shortDescription,
            slug: `https://clickboosteragency.com/services/${service.slug}`,
        })}
        />
      <Section background="dark" className="pt-16 pb-20 md:pt-24 md:pb-28">
        <Container>
          <Link
            href="/services"
            className="mb-10 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            All Services
          </Link>

          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-[var(--color-pink)]">
              Click Booster Services
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">
              {service.title}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              {service.shortDescription}
            </p>

            <div className="mt-9">
              <Button href="/contact">Discuss Your Project</Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-12 md:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-wider text-[var(--color-pink)]">
                Overview
              </p>
              <h2 className="text-3xl font-extrabold">
                A practical approach to {service.title.toLowerCase()}
              </h2>
              <p className="mt-6 text-base leading-8 text-[var(--color-text-secondary)]">
                {service.intro}
              </p>
            </div>

            <div className="rounded-2xl bg-[var(--color-surface)] p-7">
              <Target
                size={30}
                className="text-[var(--color-pink)]"
              />
              <h3 className="mt-5 text-xl font-bold">Who is this for?</h3>
              <ul className="mt-5 space-y-3">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6">
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-[var(--color-blue)]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section background="surface">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-[var(--color-pink)]">
              Why Click Booster
            </p>
            <h2 className="mt-3 text-3xl font-extrabold">
              What this service can help you achieve
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit) => (
              <div
                key={benefit}
                className="rounded-2xl border border-[var(--color-border)] bg-white p-6"
              >
                <Sparkles
                  size={23}
                  className="text-[var(--color-pink)]"
                />
                <p className="mt-5 font-semibold leading-7">{benefit}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <Layers3
                size={30}
                className="text-[var(--color-pink)]"
              />
              <h2 className="mt-5 text-3xl font-extrabold">
                What we can deliver
              </h2>
              <p className="mt-4 leading-7 text-[var(--color-text-secondary)]">
                The final scope is agreed after understanding your
                requirements, timeline and project objectives.
              </p>
            </div>

            <ul className="space-y-4">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-1 shrink-0 text-[var(--color-blue)]"
                  />
                  <span className="leading-7">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section background="surface">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl font-extrabold">
              Frequently Asked Questions
            </h2>

            <div className="mt-10 space-y-4">
              {service.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-[var(--color-border)] bg-white p-6"
                >
                  <summary className="cursor-pointer list-none pr-6 font-bold marker:hidden">
                    {faq.question}
                    <span className="float-right text-[var(--color-pink)] transition group-open:rotate-45">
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
        </Container>
      </Section>

      <Section background="dark">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold text-white md:text-4xl">
              Let&apos;s discuss your next project
            </h2>
            <p className="mt-5 leading-7 text-white/70">
              Tell us what you are looking to build or improve. We&apos;ll
              discuss your requirements and the next steps.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="/contact">
                Get a Free Consultation
                <ArrowRight size={17} />
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}