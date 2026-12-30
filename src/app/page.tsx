
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto flex min-h-screen max-w-[1200px] flex-col justify-center px-6 py-20">
        <p className="mb-4 font-semibold text-[#F93FA4]">
          CLICK BOOSTER
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-[#0E1635] md:text-6xl">
          Turn Your Business Potential Into Digital Growth.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
          We build digital experiences that help businesses
          establish their online presence and grow.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="/contact"
            className="rounded-full bg-[#F93FA4] px-7 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Get Started
          </a>

          <a
            href="/services"
            className="rounded-full border border-slate-300 px-7 py-3 font-semibold text-[#0E1635] transition hover:bg-slate-50"
          >
            Explore Services
          </a>
        </div>
      </section>
    </main>
  );
}
