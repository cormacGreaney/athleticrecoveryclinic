import { corporate, corporateNav } from "../../config/corporate";
import { site } from "../../config/site";
import { Wordmark } from "../Logo";

export function CorporateFooter() {
  return (
    <footer className="border-t border-white/8 bg-arc-void">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm">
          <a
            href={corporate.path}
            className="inline-flex rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arc-green/70"
            aria-label="Athletic Recovery Clinic Corporate Bookings"
          >
            <Wordmark />
          </a>
          <p className="mt-4 text-sm leading-relaxed text-white/50">
            Employee wellness, delivered on site. {corporate.programme}, by
            Athletic Recovery Clinic.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Corporate footer">
          {corporateNav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a href="/" className="text-sm text-white/60 transition-colors hover:text-white">
            Clinic site
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/60 transition-colors hover:text-white"
          >
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="text-sm text-white/60 transition-colors hover:text-white"
          >
            {site.email}
          </a>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/60 transition-colors hover:text-white"
          >
            {site.instagramHandle}
          </a>
        </nav>
      </div>
      <div className="border-t border-white/6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a href="/privacy" className="transition-colors hover:text-white">
            Privacy
          </a>
          <p>{site.addressLine}</p>
        </div>
      </div>
    </footer>
  );
}
