import { corporateSteps } from "../../config/corporate";

export function CorporateProcess() {
  return (
    <section id="how-it-works" className="section-wrap pt-0">
      <div className="section-inner">
        <div className="max-w-2xl">
          <p className="eyebrow">How it works</p>
          <h2 className="section-title mt-4">
            You provide the space. We handle everything else.
          </h2>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {corporateSteps.map((item) => (
            <li key={item.step} className="service-card">
              <p className="font-display text-sm font-semibold tracking-[0.18em] text-arc-green">
                {item.step}
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-white/58">
                {item.copy}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
