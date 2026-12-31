import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Megaphone,
  Search,
  Share2,
  Smartphone,
  Video,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { otherServices } from "@/data/other-services";

export const metadata: Metadata = {
  title: "Digital Marketing & Development Services",
  description:
    "Explore website development, web and app development, Meta Ads, SEO, social media management and video editing services from Click Booster.",
  alternates: {
    canonical: "https://clickboosteragency.com/services",
  },
};

const icons = [
  Code2,
  Smartphone,
  Megaphone,
  Search,
  Share2,
  Video,
];

export default function ServicesPage() {
  return (
    <main>
      <Section background="dark" className="pt-20 pb-24 md:pt-28">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--color-pink)]">
              What We Do
            </p>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white md:text-6xl">
              Digital services built around your business goals.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              From building your online presence to reaching the right
              audience, explore the services that can support your
              business&apos;s digital growth.
            </p>

            <div className="mt-9">
              <Button href="/contact">Discuss Your Requirements</Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-[var(--color-pink)]">
              Our Services
            </p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Everything you need to build your digital presence
            </h2>
            <p className="mt-5 leading-7 text-[var(--color-text-secondary)]">
              Explore our services and find the right starting point
              for your business.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/services/website-development"
              className="group rounded-2xl border border-[var(--color-border)] bg-white p-7 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:border-[var(--color-pink)]"
            >
              <Code2
                size={30}
                className="text-[var(--color-pink)]"
              />
              <h3 className="mt-6 text-xl font-bold">
                Website Development
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                Custom websites, business websites, e-commerce,
                landing pages, redesign and maintenance.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold">
                Explore Service
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </span>
            </Link>

            {otherServices.map((service, index) => {
              const Icon = icons[index + 1];

              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group rounded-2xl border border-[var(--color-border)] bg-white p-7 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:border-[var(--color-pink)]"
                >
                  <Icon
                    size={30}
                    className="text-[var(--color-pink)]"
                  />
                  <h3 className="mt-6 text-xl font-bold">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                    {service.shortDescription}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold">
                    Explore Service
                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section background="surface">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold">
              Not sure which service you need?
            </h2>
            <p className="mt-5 leading-7 text-[var(--color-text-secondary)]">
              Share your business goals with us. We can help identify
              the services that make sense for your requirements.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="/contact">Talk to Our Team</Button>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}