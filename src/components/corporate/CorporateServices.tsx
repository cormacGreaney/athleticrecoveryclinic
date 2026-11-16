import { corporateAudiences, corporateServices } from "../../config/corporate";
import { serviceIcons } from "../icons";

export function CorporateServices() {
  return (
    <section id="services" className="section-wrap">
      <div className="section-inner">
        <div className="max-w-2xl">
          <p className="eyebrow">Services</p>
          <h2 className="section-title mt-4">What I can bring</h2>
          <p className="mt-5 text-base leading-relaxed text-white/60 sm:text-lg">
            The same treatments as the clinic, set up for a group. I come to
            you around Nenagh, or you book a block of time at the clinic.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

        <div className="mt-16 max-w-2xl">
          <p className="eyebrow">Who it’s for</p>
          <h2 className="section-title mt-4">Teams, clubs, and events</h2>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {corporateAudiences.map((item) => (
            <li key={item.title} className="surface-card p-6 sm:p-7">
              <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-white/58">
                {item.copy}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
