import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Globe } from "lucide-react";

import { websiteServices } from "@/data/website-services";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Website Development Services",
  description:
    "Explore custom websites, business websites, e-commerce stores, landing pages, website redesign and maintenance services from Click Booster.",
  alternates: {
    canonical: "/services/website-development",
  },
};

export function getServiceSchema(service: {
  title: string;
  shortDescription: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    url: service.url,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export default function WebsiteDevelopmentPage() {
  return (
    <main>
      <Section
        className="bg-[var(--color-surface)]"
        containerClassName="max-w-4xl text-center"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[var(--color-pink)] shadow-[var(--shadow-card)]">
          <Globe size={27} />
        </div>

        <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
          Website Development
        </p>

        <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-[var(--color-primary)] sm:text-5xl">
          Websites Designed to Support Your Business Growth
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--color-text-secondary)] md:text-lg">
          From business websites and custom platforms to
          e-commerce stores and campaign landing pages,
          explore website solutions built around your goals.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/contact">
            Discuss Your Website
            <ArrowUpRight size={18} />
          </Button>

          <Button href="#website-services" variant="outline">
            Explore Solutions
          </Button>
        </div>
      </Section>

      <Section id="website-services">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
            Our Website Services
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-[var(--color-primary)] sm:text-4xl">
            Find the Right Website Solution
          </h2>

          <p className="mt-5 leading-8 text-[var(--color-text-secondary)]">
            Choose a service based on what your business
            needs today. We can discuss the scope and
            recommend a suitable approach.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {websiteServices.map((service, index) => (
            <article
              key={service.slug}
              className="flex h-full flex-col rounded-2xl border border-[var(--color-border)] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-pink)] hover:shadow-[var(--shadow-card)]"
            >
              <span className="text-sm font-bold text-[var(--color-pink)]">
                0{index + 1}
              </span>

              <h2 className="mt-4 text-xl font-bold text-[var(--color-primary)]">
                {service.title}
              </h2>

              <p className="mt-3 flex-1 text-sm leading-7 text-[var(--color-text-secondary)]">
                {service.shortDescription}
              </p>

              <Link
                href={`/services/website-development/${service.slug}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--color-primary)] transition hover:text-[var(--color-pink)]"
              >
                Explore Service
                <ArrowUpRight size={17} />
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section background="surface">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
              Our Approach
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[var(--color-primary)]">
              More Than Just Website Design
            </h2>

            <p className="mt-5 leading-8 text-[var(--color-text-secondary)]">
              A useful business website needs clear content,
              intuitive navigation, responsive layouts and
              a technical foundation that supports your goals.
              We consider these elements while planning your project.
            </p>
          </div>

          <ul className="space-y-4">
            {[
              "Responsive layouts for mobile, tablet and desktop",
              "Clear page structure and user navigation",
              "SEO-friendly technical foundations",
              "Performance and usability considerations",
              "Contact and enquiry options based on requirements",
            ].map((item) => (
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

      <Section>
        <div className="mx-auto max-w-3xl rounded-3xl bg-[var(--color-primary)] px-6 py-12 text-center sm:px-12">
          <h2 className="text-3xl font-extrabold text-white">
            Planning a New Website?
          </h2>

          <p className="mt-4 leading-8 text-white/65">
            Share your requirements and let&apos;s discuss the
            right website solution for your business.
          </p>

          <div className="mt-7">
            <Button href="/contact">
              Get a Free Consultation
              <ArrowUpRight size={18} />
            </Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
