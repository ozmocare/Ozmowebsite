import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import { PageHero } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How OZMO Gym & Spa collects, uses and protects the details you share through our website enquiry, contact and franchise forms.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy" },
};

const LAST_UPDATED = "26 December 2026";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-white/10 pt-8">
      <h2 className="font-display text-2xl font-black uppercase">{title}</h2>
      <div className="mt-4 space-y-4 leading-8 text-white/75">{children}</div>
    </section>
  );
}

const list = "list-disc space-y-2 pl-6 marker:text-brand";
const mail = (
  <a href={`mailto:${site.email}`} className="text-brand hover:underline">
    {site.email}
  </a>
);

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <PageHero
        eyebrow="Privacy"
        title={
          <>
            Privacy <span className="text-brand">policy</span>
          </>
        }
        lead="What we collect when you contact us through this website, why we collect it, and the choices you have."
        image="/images/luxe-reception.jpg"
        crumbs={[{ name: "Privacy Policy", href: "/privacy" }]}
      />

      <div className="wrap max-w-3xl space-y-10 pb-24">
        <p className="text-sm text-white/50">Last updated: {LAST_UPDATED}</p>

        <Section title="Who we are">
          <p>
            This website, www.ozmogyms.com, is run by {site.legalName} ({site.address}). In this policy &quot;OZMO&quot;,
            &quot;we&quot; and &quot;us&quot; mean {site.legalName} and its branches. For any privacy question, email us
            at {mail}.
          </p>
        </Section>

        <Section title="What we collect">
          <p>We collect what you choose to give us in our forms, and basic information about how the website is used:</p>
          <ul className={list}>
            <li>
              <strong>Membership enquiries and the contact form:</strong> your name, phone number, email (optional),
              preferred branch, the service you&apos;re interested in, a preferred call-back time and any message you
              write.
            </li>
            <li>
              <strong>Franchise enquiries:</strong> your name, phone number, email, city, investment budget range and
              your message.
            </li>
            <li>
              <strong>How you reached us:</strong> the page you submitted the form on and, if you came from an online
              ad, the campaign details in the link (such as the ad source, campaign name and Google Ads click ID).
            </li>
            <li>
              <strong>Website use:</strong> the pages you view, links you click, your approximate location, and your
              device and browser type, collected through Google Analytics.
            </li>
          </ul>
          <p>
            We don&apos;t ask for payment details, ID documents or health information on this website. We don&apos;t
            create accounts for visitors.
          </p>
        </Section>

        <Section title="How we use it">
          <ul className={list}>
            <li>To call, message or email you back about the membership, service or franchise you asked about.</li>
            <li>To pass your enquiry to the OZMO branch you chose, so they can help you.</li>
            <li>To understand which of our ads and pages bring in enquiries, so we can improve them.</li>
          </ul>
          <p>
            We contact you only about your enquiry and OZMO memberships, offers or franchise opportunities. If you
            don&apos;t want to hear from us again, tell us when we call or email {mail}.
          </p>
        </Section>

        <Section title="Where it is stored and who can see it">
          <p>
            Enquiries are stored in a secure database and in OZMO&apos;s own Google account (a spreadsheet and an email
            alert to our team), so that our staff can follow up. Only OZMO staff who handle enquiries can see them.
          </p>
          <p>
            We use trusted service providers to run the website and store this information, including our website host
            (Vercel), our database provider (Supabase) and Google. They process it on our behalf and may store it on
            servers outside India.
          </p>
          <p>We do not sell or rent your personal information to anyone.</p>
        </Section>

        <Section title="Cookies, analytics and advertising">
          <p>
            We use Google Tag Manager and Google Analytics to see how visitors find and use this website. Google Analytics
            sets cookies in your browser to do this. You can opt out with{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand hover:underline"
            >
              Google&apos;s opt-out add-on
            </a>
            .
          </p>
          <p>
            When our Google Ads tag is active, Google may set cookies or use similar technology to tell us when someone
            who clicked one of our ads sends an enquiry. This helps us measure our advertising. You can control ad
            personalisation in your{" "}
            <a
              href="https://myadcenter.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand hover:underline"
            >
              Google account settings
            </a>{" "}
            and block cookies in your browser.
          </p>
        </Section>

        <Section title="How long we keep it">
          <p>
            We keep enquiry details for as long as we need them to follow up and for our records, and delete them when
            they are no longer needed or when you ask us to.
          </p>
        </Section>

        <Section title="Your choices">
          <p>
            Under India&apos;s Digital Personal Data Protection Act, 2023, you can ask us to tell you what details we hold
            about you, correct them, or delete them, and you can withdraw your consent to being contacted. Email {mail}{" "}
            and we&apos;ll respond within a reasonable time.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            If we change how we handle your information, we&apos;ll update this page and the date at the top. Questions?
            Email {mail} or <Link href="/contact" className="text-brand hover:underline">contact us</Link>.
          </p>
        </Section>
      </div>
    </>
  );
}
