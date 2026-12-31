import type { Metadata } from "next";
import {
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact Us | Get a Free Consultation",
  description:
    "Contact Click Booster to discuss website development, digital marketing, Meta Ads, SEO and other digital services.",
  alternates: {
    canonical: "https://clickboosteragency.com/contact",
  },
};

export default function ContactPage() {
  return (
    <main>
      <Section background="dark" className="pt-16 pb-20 md:pt-24 md:pb-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--color-pink)]">
              Get in Touch
            </p>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white md:text-6xl">
              Let&apos;s talk about growing your business
            </h1>

            <p className="mt-6 text-lg leading-8 text-white/75">
              Tell us about your requirements. We&apos;ll understand
              your goals and discuss how our digital services can help.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[var(--color-pink)]">
                Contact Information
              </p>

              <h2 className="mt-3 text-3xl font-extrabold">
                Start a conversation
              </h2>

              <p className="mt-5 leading-7 text-[var(--color-text-secondary)]">
                Have a project in mind or need help choosing the right
                service? Send us an enquiry and our team will get in
                touch.
              </p>

              <div className="mt-9 space-y-6">
                <div className="flex gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface)]">
                    <Mail className="text-[var(--color-pink)]" />
                  </div>
                  <div>
                    <h3 className="font-bold">Email</h3>
                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                      Use the enquiry form to reach our team.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface)]">
                    <MessageCircle className="text-[var(--color-pink)]" />
                  </div>
                  <div>
                    <h3 className="font-bold">Consultation</h3>
                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                      Discuss your requirements with our team.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface)]">
                    <MapPin className="text-[var(--color-pink)]" />
                  </div>
                  <div>
                    <h3 className="font-bold">Service Area</h3>
                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                      Serving businesses across India.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-card)] md:p-9">
              <h2 className="text-2xl font-extrabold">
                Send us an enquiry
              </h2>
              <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                Share a few details so we can understand your project.
              </p>

              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}