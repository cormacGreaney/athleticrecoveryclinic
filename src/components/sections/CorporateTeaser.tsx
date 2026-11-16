import { corporate } from "../../config/corporate";

export function CorporateTeaser() {
  return (
    <section className="section-wrap pt-0" aria-labelledby="corporate-teaser-title">
      <div className="section-inner">
        <div className="nutrition-band px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <p className="eyebrow">For Businesses</p>
          <h2 id="corporate-teaser-title" className="section-title mt-4 max-w-2xl">
            Bring recovery to your team.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/62 sm:text-lg">
            On-site sports massage, recovery treatments, and nutrition for
            workplaces, clubs, and events around Nenagh.
          </p>
          <a href={corporate.path} className="btn-primary mt-7 w-full sm:w-auto">
            Corporate bookings
          </a>
        </div>
      </div>
    </section>
  );
}
