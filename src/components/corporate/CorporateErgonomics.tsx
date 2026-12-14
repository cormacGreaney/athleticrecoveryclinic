import { ergonomics } from "../../config/corporate";
import { IconCheck } from "../icons";

export function CorporateErgonomics() {
  return (
    <section id="ergonomics" className="section-wrap pt-0">
      <div className="section-inner">
        <div className="nutrition-band px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <p className="eyebrow">Ergonomic assessments</p>
          <h2 className="section-title mt-4 max-w-3xl">
            Ergonomic assessments,
            <br />
            <span className="text-gradient">delivered on site.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/62 sm:text-lg">
            {ergonomics.intro}
          </p>

          <p className="eyebrow mt-12">What we deliver</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {ergonomics.deliver.map((item) => (
              <li key={item.title} className="service-card">
                <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-white/58">
                  {item.copy}
                </p>
              </li>
            ))}
          </ul>

          <p className="eyebrow mt-12">Choose your option</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {ergonomics.options.map((option) => (
              <article key={option.id} className="surface-card p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.2em] text-arc-green uppercase">
                  {option.label}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
                  {option.capacity}
                </h3>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-semibold tracking-tight text-arc-green">
                    {option.price}
                  </span>
                  <span className="text-lg font-medium text-arc-green/85">
                    {option.unit}
                  </span>
                </p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-white/65">
                  {option.copy}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-white/8 bg-arc-void/50 p-6 sm:p-8">
            <p className="eyebrow">Your legal requirements</p>
            <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {ergonomics.legalTitle}
            </h3>
            <p className="mt-3 max-w-3xl text-[0.95rem] leading-relaxed text-white/62">
              {ergonomics.legalCopy}
            </p>
          </div>

          <p className="eyebrow mt-12">Why employers choose us</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {ergonomics.reasons.map((reason) => (
              <li
                key={reason}
                className="flex items-center gap-4 rounded-2xl border border-white/8 bg-arc-card/50 p-5"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-arc-green text-[#06210c]">
                  <IconCheck className="h-5 w-5" />
                </span>
                <span className="font-display text-[0.98rem] font-medium leading-snug text-white">
                  {reason}
                </span>
              </li>
            ))}
          </ul>

          <a href="#enquire" className="btn-primary mt-10 w-full sm:w-auto">
            Book your assessments
          </a>
        </div>
      </div>
    </section>
  );
}
