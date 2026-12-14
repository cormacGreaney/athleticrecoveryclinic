import { corporate } from "../../config/corporate";

export function CorporateTeaser() {
  return (
    <section className="section-wrap pt-0" aria-labelledby="corporate-teaser-title">
      <div className="section-inner">
        <div className="nutrition-band px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <p className="eyebrow">Corporate Bookings</p>
          <h2 id="corporate-teaser-title" className="section-title mt-4 max-w-2xl">
            Employee wellness, delivered on site.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/62 sm:text-lg">
            Expert hands-on care brought to your workplace. Wellness days from
            €495 a month, with an optional guest speaker for your team.
          </p>
          <a href={corporate.path} className="btn-primary mt-7 w-full sm:w-auto">
            Corporate wellness
          </a>
        </div>
      </div>
    </section>
  );
}
