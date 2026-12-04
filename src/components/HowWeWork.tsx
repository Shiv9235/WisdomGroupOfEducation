import { PROCESS_STEPS } from "@/data/siteConfig";

export default function HowWeWork() {
  return (
    <section
      id="how-we-work"
      className="scroll-mt-20 bg-[#FAF7F2] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            How It Works
          </h2>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D99B00] md:hidden">
            Swipe →
          </span>
        </div>

        <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:mt-8 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.stepNumber}
              className="royal-card flex w-[76vw] max-w-[280px] shrink-0 snap-start flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[#D99B00]/70 md:w-auto md:max-w-none"
            >
              <div>
                <span className="tabular-nums inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D1F4F] text-sm font-bold text-[#F5B700]">
                  {step.stepNumber}
                </span>

                <h3 className="mt-4 font-editorial text-lg font-bold text-[#0F172A]">
                  {step.title}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-[#475569]">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
