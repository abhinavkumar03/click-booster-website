import type { Metadata } from "next";
import {
  Target,
  Lightbulb,
  Layers3,
  Handshake,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "About Us | Click Booster Digital Agency",
  description:
    "Learn about Click Booster's approach to website development, digital marketing and helping businesses build their online presence.",
  alternates: {
    canonical: "https://clickboosteragency.com/about",
  },
  openGraph: {
    title: "About Click Booster",
    description:
      "Learn about our approach to digital marketing, website development and business growth.",
    url: "https://clickboosteragency.com/about",
    type: "website",
  },
};

const principles = [
  {
    icon: Target,
    title: "Goal-Oriented Thinking",
    description:
      "We begin by understanding your business, audience and objectives before recommending a digital solution.",
  },
  {
    icon: Lightbulb,
    title: "Practical Solutions",
    description:
      "We focus on solutions that address real business requirements rather than adding unnecessary complexity.",
  },
  {
    icon: Layers3,
    title: "Connected Digital Services",
    description:
      "Web development, advertising, SEO and creative work can support each other when planned as part of a broader strategy.",
  },
  {
    icon: Handshake,
    title: "Clear Communication",
    description:
      "We aim to keep project scope, deliverables, timelines and communication clear throughout the engagement.",
  },
];

const approach = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business, target audience, challenges and goals.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We identify the appropriate services, scope and execution approach.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "We work on the agreed deliverables with attention to quality and usability.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We review the work and identify opportunities for further improvement.",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <Section background="dark" className="pt-20 pb-24 md:pt-28 md:pb-32">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--color-pink)]">
              About Click Booster
            </p>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white md:text-6xl">
              Helping businesses build a stronger digital presence.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              We bring website development, digital marketing and
              creative services together to help businesses build,
              promote and improve their online presence.
            </p>

            <div className="mt-9">
              <Button href="/contact">
                Let&apos;s Discuss Your Goals
                <ArrowRight size={17} />
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Introduction */}
      <Section>
        <Container>
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[var(--color-pink)]">
                Who We Are
              </p>

              <h2 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">
                Digital services focused on business needs.
              </h2>

              <p className="mt-6 leading-8 text-[var(--color-text-secondary)]">
                Click Booster is a digital services agency offering
                website development, web and app development, paid
                advertising, SEO, social media management and video
                editing.
              </p>

              <p className="mt-4 leading-8 text-[var(--color-text-secondary)]">
                Our focus is to understand what a business needs and
                recommend an appropriate combination of digital
                services. Whether you are establishing your online
                presence or improving an existing one, we work around
                your requirements and agreed project scope.
              </p>
            </div>

            <div className="rounded-3xl bg-[var(--color-surface)] p-8 md:p-10">
              <p className="text-sm font-bold uppercase tracking-wider text-[var(--color-pink)]">
                Our Purpose
              </p>

              <h3 className="mt-5 text-3xl font-extrabold leading-snug">
                Turn Your Business Potential Into Digital Growth.
              </h3>

              <p className="mt-5 leading-8 text-[var(--color-text-secondary)]">
                We aim to make digital services more accessible,
                understandable and useful for businesses looking to
                grow their online presence.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Principles */}
      <Section background="surface">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-[var(--color-pink)]">
              What Guides Us
            </p>

            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              A thoughtful approach to every project.
            </h2>

            <p className="mt-5 leading-7 text-[var(--color-text-secondary)]">
              Our working principles help keep projects focused on
              business requirements and practical outcomes.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <div
                  key={principle.title}
                  className="rounded-2xl border border-[var(--color-border)] bg-white p-7"
                >
                  <Icon
                    size={30}
                    className="text-[var(--color-pink)]"
                  />

                  <h3 className="mt-6 text-lg font-bold">
                    {principle.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section>
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-[var(--color-pink)]">
              How We Work
            </p>

            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              From your idea to execution.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((item) => (
              <div key={item.number}>
                <span className="text-4xl font-extrabold text-[var(--color-pink)]">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section background="surface">
        <Container>
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[var(--color-pink)]">
                What We Offer
              </p>

              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Services to support your digital journey.
              </h2>

              <p className="mt-5 leading-8 text-[var(--color-text-secondary)]">
                From creating your website to reaching your target
                audience, explore our services and find the right
                starting point for your business.
              </p>

              <div className="mt-8">
                <Button href="/services">
                  Explore All Services
                  <ArrowRight size={17} />
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {[
                "Website and application development",
                "Meta and paid advertising",
                "Search engine optimization",
                "Social media management",
                "Video and creative editing",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-[var(--color-blue)]"
                  />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section background="dark">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold text-white md:text-4xl">
              Have a project in mind?
            </h2>

            <p className="mt-5 leading-8 text-white/70">
              Tell us about your business and what you want to
              accomplish. Let&apos;s discuss how we can help.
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
    </main>
  );
}