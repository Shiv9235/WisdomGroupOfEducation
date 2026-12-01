import { PROCESS_STEPS } from "@/data/siteConfig";

export default function HowWeWork() {
  return (
    <section
      id="how-we-work"
      className="scroll-mt-24 bg-[#FAF7F2] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#D99B00]/40 bg-[#F5B700]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F1E4A]">
            4-Step Transparent Process
          </span>
          <h2 className="mt-3 font-editorial text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            How Wisdom Group of Education (WGE) Works
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
            From your first 1-on-1 discussion at R-Tech Mall, Jagatpura to
            securing your regular degree seat with scholarship and placement
            support.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.stepNumber}
              className="royal-card relative flex flex-col rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[#D99B00]/70"
            >
              <div className="flex items-center justify-between">
                <span className="tabular-nums inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F1E4A] to-[#1B2A6B] font-editorial text-xl font-extrabold text-[#F5B700] shadow-xs ring-2 ring-[#F5B700]/40">
                  {step.stepNumber}
                </span>
                <span className="h-1 w-12 rounded-full bg-[#F5B700]" />
              </div>

              <h3 className="mt-5 font-editorial text-xl font-bold leading-snug text-[#0F172A]">
                {step.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
