import type { Metadata } from "next";
import { Footer } from "../../components/Footer";
import { Navbar } from "../../components/Navbar";
import { site } from "../../config/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.name} handles messages you send by WhatsApp, email, or Instagram.`,
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="pb-24 pt-32">
        <div className="section-inner">
          <div className="max-w-2xl">
            <p className="eyebrow">Privacy</p>
            <h1 className="section-title mt-4">How I handle your details</h1>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-white/65 sm:text-lg">
              <p>
                I’m {site.practitioner.name}, and I trade as {site.name} from{" "}
                {site.addressLine}. You can reach me at{" "}
                <a className="text-white underline decoration-white/20 underline-offset-4 hover:decoration-white" href={`mailto:${site.email}`}>
                  {site.email}
                </a>{" "}
                or {site.phone}.
              </p>
              <p>
                If you message me on WhatsApp, email, or Instagram, or send a
                corporate enquiry, I receive your name, your contact details,
                and whatever you tell me. I use that to reply, arrange a
                booking, and carry out the session. If you mention pain or an
                injury, I only use that to plan your treatment.
              </p>
              <p>
                The enquiry form on this website does not store what you type.
                Send on WhatsApp and Send by email open those apps for you.
                Nothing from the form is saved here.
              </p>
              <p>
                This website does not use analytics or advertising cookies, so
                there is no cookie banner.
              </p>
              <p>
                I keep messages for as long as I need them for your booking and
                any follow-up, then I delete them. I don’t sell your details or
                pass them on for marketing. WhatsApp and Instagram are run by
                Meta, and email goes through our email providers, so those
                companies also handle the message under their own rules.
              </p>
              <p>
                You can ask me what I hold, ask me to correct it, or ask me to
                delete it. Email me, or complain to the Data Protection
                Commission at{" "}
                <a
                  className="text-white underline decoration-white/20 underline-offset-4 hover:decoration-white"
                  href="https://www.dataprotection.ie"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  dataprotection.ie
                </a>
                .
              </p>
              <p className="text-sm text-white/40">Updated November 2026.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
