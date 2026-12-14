import { corporateStats, corporateStatsSource } from "../../config/corporate";

export function CorporateStats() {
  return (
    <section className="section-wrap pb-0" aria-labelledby="corporate-stats-title">
      <div className="section-inner">
        <div className="max-w-2xl">
          <p className="eyebrow">Why it matters</p>
          <h2 id="corporate-stats-title" className="section-title mt-4">
            The cost of injury at work
          </h2>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {corporateStats.map((stat) => (
            <li key={stat.value} className="service-card">
              <p className="font-display text-4xl font-semibold tracking-tight text-arc-green sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-white/70">
                {stat.label}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-5 max-w-4xl text-xs leading-relaxed text-white/38">
          {corporateStatsSource}
        </p>
      </div>
    </section>
  );
}
