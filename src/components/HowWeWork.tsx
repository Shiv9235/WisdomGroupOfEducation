import { PROCESS_STEPS } from "@/data/siteConfig";

export default function HowWeWork() {
  return (
    <section
      id="how-we-work"
      className="scroll-mt-20 border-b border-[#E5E9F0] bg-[#F7F8FA] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#FFF3D3] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B87305]">
            Simple 4-Step Admission Process
          </span>
          <h2 className="mt-2 font-editorial text-2xl font-extrabold tracking-[-0.02em] text-[#182845] sm:text-3xl">
            How It Works
          </h2>
        </div>

        <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:mt-8 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.stepNumber}
              className="flex w-[76vw] max-w-[280px] shrink-0 snap-start flex-col justify-between rounded-[18px] border border-[#E5E9F0] bg-white p-6 shadow-[0_2px_10px_rgba(20,30,60,0.05)] transition hover:-translate-y-0.5 hover:border-[#2F3E67]/45 hover:shadow-[0_18px_40px_rgba(20,30,60,0.1)] md:w-auto md:max-w-none"
            >
              <div>
                <span className="tabular-nums inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#1C2747] text-sm font-extrabold text-[#F4B52D]">
                  {step.stepNumber}
                </span>

                <h3 className="mt-4 font-editorial text-lg font-extrabold text-[#182845]">
                  {step.title}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-[#526179]">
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
