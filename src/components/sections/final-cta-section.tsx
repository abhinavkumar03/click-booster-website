import { ArrowUpRight, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export function FinalCtaSection() {
  return (
    <Section
      id="contact"
      background="dark"
      className="relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[var(--color-blue)] opacity-30 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[var(--color-pink)] opacity-20 blur-3xl" />

      <div className="relative mx-auto max-w-3xl text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[var(--color-pink)]">
          <MessageCircle size={27} />
        </div>

        <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-sky)]">
          Let&apos;s Work Together
        </p>

        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
          Have a Business Goal?
          <span className="block text-[var(--color-pink)]">
            Let&apos;s Make It Happen.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-8 text-white/65">
          Tell us what you want to build or improve. Let&apos;s
          discuss your requirements and find the right digital
          solution for your business.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href="/contact">
            Start a Conversation
            <ArrowUpRight size={18} />
          </Button>

          <Button href="/#services" variant="outline">
            Explore Services
          </Button>
        </div>

        <p className="mt-5 text-xs text-white/50">
          Website development · Digital marketing · SEO · Creative solutions
        </p>
      </div>
    </Section>
  );
}
