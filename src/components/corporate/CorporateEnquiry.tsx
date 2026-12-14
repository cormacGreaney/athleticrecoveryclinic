"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { enquiryInterests } from "../../config/corporate";
import { site } from "../../config/site";
import { IconInstagram, IconMail, IconWhatsApp } from "../icons";

const directContacts = [
  {
    label: "WhatsApp",
    value: site.phone,
    href: site.whatsapp,
    icon: IconWhatsApp,
    external: true,
  },
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: IconMail,
    external: false,
  },
  {
    label: "Instagram",
    value: site.instagramHandle,
    href: site.instagram,
    icon: IconInstagram,
    external: true,
  },
] as const;

type Enquiry = {
  name: string;
  organisation: string;
  email: string;
  phone: string;
  interest: string;
  teamSize: string;
  message: string;
};

const emptyEnquiry: Enquiry = {
  name: "",
  organisation: "",
  email: "",
  phone: "",
  interest: "",
  teamSize: "",
  message: "",
};

function buildEnquiry(values: Enquiry) {
  const lines = [
    "Corporate wellness enquiry",
    "",
    `Name: ${values.name.trim()}`,
    `Organisation: ${values.organisation.trim()}`,
    `Email: ${values.email.trim()}`,
  ];

  if (values.phone.trim()) lines.push(`Phone: ${values.phone.trim()}`);
  lines.push(`Looking for: ${values.interest}`);
  if (values.teamSize.trim()) lines.push(`Team size: ${values.teamSize.trim()}`);
  if (values.message.trim()) lines.push("", values.message.trim());

  return lines.join("\r\n");
}

function openMailDraft(subject: string, body: string) {
  const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const link = document.createElement("a");
  link.href = href;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function InterestSelect({
  value,
  onChange,
  labelId,
}: {
  value: string;
  onChange: (value: string) => void;
  labelId: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative mt-2">
      <button
        type="button"
        className="field flex cursor-pointer items-center justify-between gap-3 text-left"
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((current) => !current)}
      >
        <span className={value ? "" : "text-white/35"}>{value || "Select one"}</span>
        <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-white/50" aria-hidden>
          <path
            d="M5 7.5 10 12.5 15 7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-white/10 bg-arc-navy py-2 shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
        >
          {enquiryInterests.map((interest) => {
            const selected = interest === value;
            return (
              <li key={interest} role="option" aria-selected={selected}>
                <button
                  type="button"
                  className={`w-full cursor-pointer px-4 py-3 text-left text-sm text-white transition-colors hover:bg-white/8 ${
                    selected ? "bg-white/8" : ""
                  }`}
                  onClick={() => {
                    onChange(interest);
                    setOpen(false);
                  }}
                >
                  {interest}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

export function CorporateEnquiry() {
  const [values, setValues] = useState<Enquiry>(emptyEnquiry);
  const [error, setError] = useState("");

  function update<K extends keyof Enquiry>(key: K, value: Enquiry[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = values.name.trim();
    const organisation = values.organisation.trim();
    const email = values.email.trim();

    if (!name || !organisation || !email || !values.interest) {
      setError("Add your name, organisation, email, and what you’re looking for.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Add a valid email address.");
      return;
    }

    setError("");
    const body = buildEnquiry({ ...values, name, organisation, email });
    const channel = (event.nativeEvent as SubmitEvent).submitter?.getAttribute(
      "value",
    );

    if (channel === "email") {
      openMailDraft(`Corporate wellness - ${organisation}`, body);
      return;
    }

    window.open(
      `${site.whatsapp}?text=${encodeURIComponent(body)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <section id="enquire" className="section-wrap">
      <div className="section-inner grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
        <div>
          <p className="eyebrow">Enquire</p>
          <h2 className="section-title mt-4">Book your first wellness day</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            Tell us about your team and which option suits, and we’ll get a
            date in the diary.
          </p>
          <dl className="mt-8 space-y-5 border-t border-white/8 pt-6">
            <div>
              <dt className="text-xs tracking-[0.18em] text-white/40 uppercase">
                Area
              </dt>
              <dd className="mt-1 text-white/85">{site.location}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.18em] text-white/40 uppercase">
                With
              </dt>
              <dd className="mt-1 text-white/85">{site.practitioner.name}</dd>
            </div>
          </dl>
        </div>

        <div>
        <form className="surface-card p-6 sm:p-8" onSubmit={onSubmit} noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-white/70">
              Name
              <input
                className="field mt-2"
                name="name"
                autoComplete="name"
                value={values.name}
                onChange={(event) => update("name", event.target.value)}
                required
              />
            </label>
            <label className="block text-sm text-white/70">
              Organisation
              <input
                className="field mt-2"
                name="organisation"
                autoComplete="organization"
                value={values.organisation}
                onChange={(event) => update("organisation", event.target.value)}
                required
              />
            </label>
            <label className="block text-sm text-white/70">
              Email
              <input
                className="field mt-2"
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                value={values.email}
                onChange={(event) => update("email", event.target.value)}
                required
              />
            </label>
            <label className="block text-sm text-white/70">
              Phone <span className="text-white/35">(optional)</span>
              <input
                className="field mt-2"
                type="tel"
                name="phone"
                autoComplete="tel"
                inputMode="tel"
                value={values.phone}
                onChange={(event) => update("phone", event.target.value)}
              />
            </label>
          </div>

          <div className="mt-4 text-sm text-white/70">
            <span id="interest-label">What are you looking for?</span>
            <InterestSelect
              labelId="interest-label"
              value={values.interest}
              onChange={(interest) => update("interest", interest)}
            />
          </div>

          <label className="mt-4 block text-sm text-white/70">
            About how many people? <span className="text-white/35">(optional)</span>
            <input
              className="field mt-2"
              name="teamSize"
              inputMode="numeric"
              placeholder="e.g. 12"
              value={values.teamSize}
              onChange={(event) => update("teamSize", event.target.value)}
            />
          </label>

          <label className="mt-4 block text-sm text-white/70">
            Anything else <span className="text-white/35">(optional)</span>
            <textarea
              className="field mt-2"
              name="message"
              rows={4}
              value={values.message}
              onChange={(event) => update("message", event.target.value)}
            />
          </label>

          {error ? (
            <p className="mt-4 text-sm text-arc-green-2" role="alert">
              {error}
            </p>
          ) : null}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="submit" value="whatsapp" className="btn-primary w-full sm:w-auto">
              Send on WhatsApp
            </button>
            <button type="submit" value="email" className="btn-secondary w-full sm:w-auto">
              Send by email
            </button>
          </div>
        </form>

        <div className="mt-8">
          <p className="text-sm text-white/60">Or contact me on</p>
          <div className="surface-card mt-4 divide-y divide-white/8 overflow-hidden">
            {directContacts.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex min-h-[4.75rem] items-center gap-4 px-6 py-4 transition-colors hover:bg-white/3 sm:px-8"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-arc-green/12 text-arc-green">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs tracking-[0.18em] text-white/40 uppercase">
                      {item.label}
                    </span>
                    <span className="mt-1 block font-display text-lg text-white">
                      {item.value}
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
