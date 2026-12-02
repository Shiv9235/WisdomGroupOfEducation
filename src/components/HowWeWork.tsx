import { PROCESS_STEPS } from "@/data/siteConfig";

export default function HowWeWork() {
  return (
    <section
      id="how-we-work"
      className="scroll-mt-24 bg-[#FAF7F2] py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#D99B00]/40 bg-[#F5B700]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F1E4A]">
            4-Step Transparent Process
          </span>
          <h2 className="mt-2.5 font-editorial text-2xl font-extrabold tracking-tight text-[#0F172A] sm:mt-3 sm:text-4xl">
            How Wisdom Group of Education (WGE) Works
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:mt-3 sm:text-base">
            From your first 1-on-1 discussion at R-Tech Mall, Jagatpura to
            securing your regular degree seat with scholarship and placement
            support.
          </p>
          <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#D99B00] md:hidden">
            Swipe steps →
          </p>
        </div>

        <div className="mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 md:mt-12 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.stepNumber}
              className="royal-card relative flex w-[78vw] max-w-[290px] shrink-0 snap-start flex-col rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#D99B00]/70 md:w-auto md:max-w-none md:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="tabular-nums inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F1E4A] to-[#1B2A6B] font-editorial text-lg font-extrabold text-[#F5B700] shadow-xs ring-2 ring-[#F5B700]/40 md:h-12 md:w-12 md:rounded-2xl md:text-xl">
                  {step.stepNumber}
                </span>
                <span className="h-1 w-10 rounded-full bg-[#F5B700] md:w-12" />
              </div>

              <h3 className="mt-4 font-editorial text-lg font-bold leading-snug text-[#0F172A] md:mt-5 md:text-xl">
                {step.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#475569] md:mt-2.5 md:text-sm">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
