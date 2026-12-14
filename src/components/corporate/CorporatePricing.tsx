import {
  corporatePlans,
  corporateReasons,
  corporateSpeaker,
} from "../../config/corporate";
import { IconCheck, IconMic } from "../icons";

export function CorporatePricing() {
  return (
    <section id="pricing" className="section-wrap pt-0">
      <div className="section-inner">
        <div className="max-w-2xl">
          <p className="eyebrow">Pricing</p>
          <h2 className="section-title mt-4">One day, or every month</h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {corporatePlans.map((plan) => {
            const featured = Boolean(plan.badge);
            return (
              <article
                key={plan.id}
                className={`relative flex flex-col rounded-[1.5rem] p-6 sm:p-8 ${
                  featured
                    ? "border border-arc-green/70 bg-arc-card/70 shadow-[0_0_0_1px_rgba(52,183,67,0.15),0_24px_80px_rgba(0,0,0,0.28)]"
                    : "surface-card"
                }`}
              >
                {plan.badge ? (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-arc-green px-3 py-1 text-[0.65rem] font-bold tracking-[0.18em] text-[#06210c] uppercase">
                    {plan.badge}
                  </span>
                ) : null}
                <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {plan.name}
                </h3>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-semibold tracking-tight text-arc-green">
                    {plan.price}
                  </span>
                  <span className="text-lg font-medium text-arc-green/85">
                    {plan.unit}
                  </span>
                </p>
                <p className="mt-2 text-sm font-medium text-arc-green-2/90">
                  {plan.subtitle}
                </p>
                <ul className="mb-8 mt-6 space-y-3 border-t border-white/8 pt-6">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 text-[0.95rem] leading-relaxed text-white/75"
                    >
                      <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-arc-green" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#enquire"
                  className={`${featured ? "btn-primary" : "btn-secondary"} mt-auto w-full`}
                >
                  Enquire about {plan.id === "day" ? "a wellness day" : "a partnership"}
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-16 max-w-2xl">
          <p className="eyebrow">Why employers choose us</p>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {corporateReasons.map((reason) => (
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

        <div className="mt-4 flex items-center gap-4 rounded-2xl border border-white/8 bg-arc-card/50 p-5 sm:p-6">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-arc-green text-[#06210c]">
            <IconMic className="h-6 w-6" />
          </span>
          <div>
            <p className="font-display text-lg font-semibold text-white">
              {corporateSpeaker.title}
            </p>
            <p className="mt-0.5 text-[0.95rem] text-white/60">
              {corporateSpeaker.copy}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
