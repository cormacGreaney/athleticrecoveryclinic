import { corporate, corporateServices } from "../../config/corporate";

const marqueeItems = [
  ...corporateServices.map((service) => service.title),
  "Guest speaker talks",
];

export function CorporateHero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col items-center justify-center px-5 pb-16 pt-28 text-center sm:px-8 sm:pt-32">
        <p className="eyebrow">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-arc-green" />
          {corporate.programme}
        </p>

        <h1 className="mt-8 max-w-3xl font-display text-[2.15rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
          Employee wellness,
          <br />
          <span className="text-gradient">delivered on site.</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
          Expert hands-on care brought to your workplace, so your team can feel
          better, move better and work better — without leaving the building.
        </p>

        <div className="mt-9 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:w-auto sm:flex-row">
          <a href="#enquire" className="btn-primary">
            Book your first wellness day
          </a>
          <a href="#pricing" className="btn-secondary">
            See pricing
          </a>
        </div>
      </div>

      <div className="relative border-y border-white/8 bg-arc-void/70">
        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map(
              (item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="flex items-center gap-8 px-4 font-display text-sm tracking-[0.22em] text-white/40 uppercase"
                >
                  {item}
                  <span className="text-arc-green/70">·</span>
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
