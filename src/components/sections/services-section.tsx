import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Globe,
  Megaphone,
  Search,
  Smartphone,
  Video,
} from "lucide-react";

import { Section } from "@/components/ui/section";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Modern, responsive and SEO-friendly websites designed to build credibility and turn visitors into enquiries.",
    icon: Globe,
    tags: ["Business Websites", "Custom Websites", "Landing Pages"],
    href: "/services/website-development",
    ctaLabel: "Explore Service",
  },
  {
    number: "02",
    title: "Web & App Development",
    description:
      "Custom web applications and mobile app solutions built around your business processes and customer needs.",
    icon: Code2,
    tags: ["Web Applications", "Mobile Apps", "Custom Software"],
    href: "/#contact",
    ctaLabel: "Discuss Your Project",
  },
    {
    number: "03",
    title: "Meta & Paid Advertising",
    description:
      "Strategic ad campaigns that help you reach relevant audiences and generate qualified business enquiries.",
    icon: Megaphone,
    tags: ["Facebook Ads", "Instagram Ads", "Lead Generation"],
    href: "/#contact",
    ctaLabel: "Discuss Your Project",
  },
  {
    number: "04",
    title: "Search Engine Optimization",
    description:
      "Improve your website's search visibility and help potential customers discover your business organically.",
    icon: Search,
    tags: ["Technical SEO", "On-page SEO", "Local SEO"],
    href: "/#contact",
    ctaLabel: "Discuss Your Project",
  },
  {
    number: "05",
    title: "Social Media Management",
    description:
      "Build a consistent brand presence with planned content, creative posts and audience-focused social strategies.",
    icon: Smartphone,
    tags: ["Content Strategy", "Social Media", "Brand Presence"],
    href: "/#contact",
    ctaLabel: "Discuss Your Project",
  },
  {
    number: "06",
    title: "Video & Creative Editing",
    description:
      "Create engaging visual content for your brand, social platforms, advertising campaigns and promotions.",
    icon: Video,
    tags: ["Reels", "Ad Creatives", "Promotional Videos"],
    href: "/#contact",
    ctaLabel: "Discuss Your Project",
  },
];

export function ServicesSection() {
  return (
    <Section id="services" background="surface">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
          What We Do
        </p>

        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-4xl">
          Digital Solutions for Every Stage of Growth
        </h2>

        <p className="mt-5 leading-8 text-[var(--color-text-secondary)]">
          Whether you&apos;re building your digital presence or
          looking to grow an established business, we bring
          the right digital services together under one roof.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              key={service.number}
              className="group flex h-full flex-col rounded-2xl border border-[var(--color-border)] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-pink)] hover:shadow-[var(--shadow-card)] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-surface)] text-[var(--color-pink)] transition group-hover:bg-[var(--color-pink)] group-hover:text-white">
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <span className="text-sm font-semibold text-slate-300">
                  {service.number}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold text-[var(--color-primary)]">
                {service.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-[var(--color-text-secondary)]">
                {service.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[var(--color-surface)] px-3 py-1.5 text-[11px] font-medium text-[var(--color-text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link href={service.href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--color-primary)] transition group-hover:text-[var(--color-pink)]"
                >
                {service.ctaLabel}
                <ArrowUpRight size={17} />
                </Link>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
