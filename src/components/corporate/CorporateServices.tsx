import { corporateServices } from "../../config/corporate";
import { serviceIcons } from "../icons";

export function CorporateServices() {
  return (
    <section id="services" className="section-wrap">
      <div className="section-inner">
        <div className="max-w-2xl">
          <p className="eyebrow">What we deliver</p>
          <h2 className="section-title mt-4">Care for your team, at work</h2>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {corporateServices.map((service) => {
            const Icon = serviceIcons[service.id];
            return (
              <li key={service.id} className="service-card">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/8 bg-white/3 text-arc-green">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-white/58">
                  {service.copy}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
