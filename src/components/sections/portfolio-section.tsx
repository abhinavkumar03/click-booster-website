import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

const projects = [
  {
    category: "Website Development",
    title: "Your Featured Website Project",
    description:
      "Add a genuine website project, its purpose and the work completed by Click Booster.",
    status: "Project image to be added",
  },
  {
    category: "Web Application",
    title: "Your Featured Application Project",
    description:
      "Showcase a real application with a short explanation of its features and business use.",
    status: "Project image to be added",
  },
  {
    category: "Digital Marketing",
    title: "Your Featured Marketing Project",
    description:
      "Add a genuine campaign example with verified objectives, work performed and results.",
    status: "Project image to be added",
  },
];

export function PortfolioSection() {
  return (
    <Section id="portfolio">
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-pink)]">
            Selected Work
          </p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-4xl">
            Work That Brings Ideas to Life
          </h2>

          <p className="mt-5 leading-8 text-[var(--color-text-secondary)]">
            Explore our projects, digital experiences and
            solutions. Each case study should explain the
            challenge, our approach and the outcome.
          </p>
        </div>

        <Button href="/contact" variant="outline">
          Discuss Your Project
          <ArrowUpRight size={17} />
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white"
          >
            <div className="flex aspect-[4/3] items-center justify-center bg-[var(--color-surface)]">
              <div className="text-center">
                <BriefcaseBusiness
                  size={34}
                  className="mx-auto text-[var(--color-blue)]"
                />
                <p className="mt-3 text-xs font-semibold text-[var(--color-text-secondary)]">
                  {project.status}
                </p>
              </div>
            </div>

            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-pink)]">
                {project.category}
              </p>

              <h3 className="mt-3 text-xl font-bold text-[var(--color-primary)]">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                {project.description}
              </p>

              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--color-primary)] hover:text-[var(--color-pink)]"
              >
                Discuss Similar Work
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
