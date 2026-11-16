import { corporateSteps } from "../../config/corporate";
import { site } from "../../config/site";

export function CorporateProcess() {
  return (
    <section id="how-it-works" className="section-wrap pt-0">
      <div className="section-inner">
        <div className="max-w-2xl">
          <p className="eyebrow">How it works</p>
          <h2 className="section-title mt-4">From a message to a date</h2>
          <p className="mt-5 text-base leading-relaxed text-white/60 sm:text-lg">
            There’s no package price on this page. It depends on the
            treatments, how many people, and whether I travel to you or you
            come to {site.locationShort}. Ask, and I’ll send a quote before
            anything is booked.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-2">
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
