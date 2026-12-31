import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe,
  Megaphone,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

const capabilities = [
  "Website Development",
  "Digital Marketing",
  "SEO & Growth",
];

export function HeroSection() {
  return (
    <Section
      className="relative overflow-hidden"
      containerClassName="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]"
    >
      <div className="relative z-10">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2">
          <span className="h-2 w-2 rounded-full bg-[var(--color-pink)]" />
          <span className="text-xs font-semibold tracking-wide text-[var(--color-primary)]">
            YOUR DIGITAL GROWTH PARTNER
          </span>
        </div>

        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight text-[var(--color-primary)] sm:text-5xl lg:text-6xl">
          Build Your Digital Presence.
          <span className="block text-[var(--color-pink)]">
            Grow Your Business.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-[var(--color-text-secondary)] md:text-lg">
          From high-performing websites to digital marketing,
          we help businesses build their online presence,
          reach the right audience and turn opportunities
          into growth.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/#contact">
            Get a Free Consultation
            <ArrowUpRight size={18} />
          </Button>

          <Button href="/#services" variant="outline">
            Explore Our Services
            <ArrowRight size={17} />
          </Button>
        </div>

        <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
          {capabilities.map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check
                size={16}
                className="text-[var(--color-deep-blue)]"
              />
              <span className="text-sm font-medium text-[var(--color-text-secondary)]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[520px]">
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[var(--color-sky)] opacity-20 blur-3xl" />
        <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-[var(--color-pink)] opacity-20 blur-3xl" />

        <div className="relative rounded-[28px] border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)] sm:p-7">
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-5">
            <div>
              <p className="text-sm font-bold text-[var(--color-primary)]">
                Your Digital Growth
              </p>
              <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                Everything working together
              </p>
            </div>

            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-pink)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-sky)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-blue)]" />
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-[var(--color-primary)] p-6 text-white">
            <p className="text-xs font-medium text-white/65">
              YOUR BUSINESS
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Ready for the next step?
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/65">
              Create a stronger online presence with the
              right digital strategy.
            </p>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-2/3 rounded-full bg-[var(--color-pink)]" />
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--color-border)] p-4">
              <Globe
                size={21}
                className="text-[var(--color-blue)]"
              />
              <p className="mt-3 text-xs font-bold text-[var(--color-primary)]">
                Websites
              </p>
              <p className="mt-1 text-[11px] leading-5 text-[var(--color-text-secondary)]">
                Build your presence
              </p>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] p-4">
              <Megaphone
                size={21}
                className="text-[var(--color-pink)]"
              />
              <p className="mt-3 text-xs font-bold text-[var(--color-primary)]">
                Marketing
              </p>
              <p className="mt-1 text-[11px] leading-5 text-[var(--color-text-secondary)]">
                Reach your audience
              </p>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] p-4">
              <Search
                size={21}
                className="text-[var(--color-deep-blue)]"
              />
              <p className="mt-3 text-xs font-bold text-[var(--color-primary)]">
                SEO
              </p>
              <p className="mt-1 text-[11px] leading-5 text-[var(--color-text-secondary)]">
                Improve visibility
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl bg-[var(--color-surface)] p-4">
            <div>
              <p className="text-xs font-semibold text-[var(--color-primary)]">
                Have a project in mind?
              </p>
              <p className="mt-1 text-[11px] text-[var(--color-text-secondary)]">
                Let&apos;s discuss your goals.
              </p>
            </div>

            <Link
              href="/#contact"
              aria-label="Discuss your project"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-pink)] text-white transition hover:opacity-90"
            >
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
