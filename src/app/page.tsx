
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export default function Home() {
  return (
    <main>
      <Section className="flex min-h-[75vh] items-center">
        <p className="mb-4 font-semibold tracking-widest text-[#F93FA4]">
          DIGITAL GROWTH PARTNER
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-[#0E1635] md:text-6xl">
          Turn Your Business Potential Into Digital Growth.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-[#64748B] md:text-lg">
          We build digital experiences that help businesses
          establish their online presence and grow.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/#contact">
            Get Started
          </Button>

          <Button href="/#services" variant="outline">
            Explore Services
          </Button>
        </div>
      </Section>
    </main>
  );
}
