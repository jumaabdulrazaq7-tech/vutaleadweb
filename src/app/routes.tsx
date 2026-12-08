import type { ReactNode } from "react";
import { createBrowserRouter } from "react-router";
import { Layout, Home, Solutions, Services, Work, About, Contact, Page, wa } from "./site";

const phone = "+255 758 277 637";
const email = "info@vutalead.com";
const emailHref = "mailto:info@vutalead.com";

/* ─── Legal pages ─── */

const LAST_UPDATED = "Last updated: 03 Sept 2026";

function LegalPage({ title, intro, note, children }: { title: string; intro: string; note?: string; children: ReactNode }) {
  return (
    <Page>
      <div className="max-w-[780px] mx-auto text-left">
        <h1 className="text-white text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
        <p className="text-gray-500 text-sm mt-3">{LAST_UPDATED}</p>

        <div className="mt-8 rounded-xl border border-dashed border-[rgba(20,198,222,.4)] bg-[rgba(20,198,222,.04)] p-5">
          <p className="text-gray-400 text-sm leading-relaxed">
            <span className="text-white font-semibold">Draft document — pending legal review.</span>{" "}
            This page is a working draft prepared by VutaLead Digital Agency and has not yet been signed off
            by a qualified legal advisor. It is published for transparency and may be updated without notice.
          </p>
          {note ? <p className="text-gray-500 text-sm leading-relaxed mt-3">{note}</p> : null}
        </div>

        <p className="mt-10 text-gray-400 text-[15px] leading-relaxed">{intro}</p>

        <div className="mt-10 space-y-10">{children}</div>
      </div>
    </Page>
  );
}

function LegalSection({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-white text-xl font-semibold tracking-tight">
        <span className="text-[var(--accent)] mr-2">{n}.</span>
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-gray-400 text-[15px] leading-relaxed">{children}</div>
    </section>
  );
}

function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span className="text-[var(--accent)] select-none">—</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function LegalA({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-[var(--accent)] hover:text-[var(--accent)] underline underline-offset-4"
    >
      {children}
    </a>
  );
}

function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains what information VutaLead collects, how we use it, who we share it with, and the choices you have. It applies to our website and to the services we deliver for clients."
      note="This draft reflects standard practice written around how VutaLead actually operates, and is not legal advice. Because we are based in the UAE and serve clients in Tanzania, it should be reviewed by a local advocate before it is relied on — in particular to confirm alignment with Tanzania's Personal Data Protection Act, 2022 and the requirements of the Personal Data Protection Commission."
    >
      <LegalSection n={1} title="Who We Are">
        <p>
          VutaLead ("VutaLead," "we," "us," or "our") is a technology and digital solutions company founded
          by Abdulrazaq Juma, based in Dubai, UAE, providing website, software, design, marketing, and
          automation services primarily to businesses, schools, and hospitals/dispensaries in Tanzania.
        </p>
        <p>
          For any privacy question, contact us via WhatsApp or Instagram (@vutalead) — see Section 9.
        </p>
      </LegalSection>

      <LegalSection n={2} title="Information We Collect">
        <p>We collect information in the following ways:</p>
        <p className="text-white font-medium">Information you give us directly:</p>
        <LegalList
          items={[
            "Name, phone number, email address, business/institution name — when you contact us via WhatsApp, our contact form, email, or social media.",
            "Project details you share during discovery calls or proposals.",
            "Payment-related information when we process payments on your behalf (see Section 5 — we do not store full card or mobile money PINs).",
          ]}
        />
        <p className="text-white font-medium">Information collected automatically when you visit our website:</p>
        <LegalList
          items={[
            "Basic usage data (pages visited, device/browser type, approximate location by IP) — used only to understand how the site is used and to keep it working well.",
            "We do not use invasive tracking or sell browsing data to third parties.",
          ]}
        />
      </LegalSection>

      <LegalSection n={3} title="How We Use Your Information">
        <p>We use the information we collect to:</p>
        <LegalList
          items={[
            "Respond to inquiries and provide quotes and proposals.",
            "Deliver the websites, systems, and services you have engaged us for.",
            "Send project updates, invoices, and support communication (primarily via WhatsApp or email).",
            "Improve our website and services.",
            "Meet legal or regulatory obligations where applicable.",
          ]}
        />
        <p>We do not sell your personal information to third parties.</p>
      </LegalSection>

      <LegalSection n={4} title="How We Share Information">
        <p>We may share information with:</p>
        <LegalList
          items={[
            "Service providers who help us operate — for example web hosting providers (such as Vercel or Netlify), payment processors (M-Pesa, Tigo Pesa, Airtel Money, or card processors), and communication tools (WhatsApp Business).",
            "Legal authorities, only if required by law.",
          ]}
        />
        <p>We do not share your information with advertisers or data brokers.</p>
      </LegalSection>

      <LegalSection n={5} title="Payments">
        <p>
          Where VutaLead integrates payment options (M-Pesa, Tigo Pesa, Airtel Money, or card payments) into
          a client's website or system, those transactions are processed directly by the relevant mobile
          money operator or payment processor under their own security and privacy terms.
        </p>
        <p>
          VutaLead does not store your mobile money PIN, full card numbers, or banking passwords.
        </p>
      </LegalSection>

      <LegalSection n={6} title="Data Retention">
        <p>
          We keep client and project information for as long as needed to deliver services, maintain support
          history, and meet reasonable business and legal record-keeping needs. You can request deletion of
          your personal data at any time (see Section 8), subject to any legal retention requirements.
        </p>
      </LegalSection>

      <LegalSection n={7} title="Data Security">
        <p>
          We take reasonable technical and organizational steps to protect the information we hold, including
          secure hosting and limited access to client data. No system is 100% secure, but we work to protect
          your information appropriately given the size and nature of our business.
        </p>
      </LegalSection>

      <LegalSection n={8} title="Your Rights">
        <p>Depending on applicable law, you may have the right to:</p>
        <LegalList
          items={[
            "Ask what personal information we hold about you.",
            "Ask us to correct inaccurate information.",
            "Ask us to delete your information.",
            "Withdraw consent to marketing communication at any time — for example by replying STOP on WhatsApp or telling us directly.",
          ]}
        />
        <p>To exercise any of these rights, contact us using the details in Section 9.</p>
      </LegalSection>

      <LegalSection n={9} title="Contact Us">
        <p>
          If you have questions about this Privacy Policy or how your information is handled:
        </p>
        <ul className="space-y-2">
          <li className="flex gap-3">
            <span className="text-[var(--accent)] select-none">—</span>
            <span>WhatsApp: <LegalA href={wa}>{phone}</LegalA></span>
          </li>
          <li className="flex gap-3">
            <span className="text-[var(--accent)] select-none">—</span>
            <span>Instagram: <LegalA href="https://instagram.com/vutalead">@vutalead</LegalA></span>
          </li>
          <li className="flex gap-3">
            <span className="text-[var(--accent)] select-none">—</span>
            <span>Email: <LegalA href={emailHref}>{email}</LegalA></span>
          </li>
          <li className="flex gap-3">
            <span className="text-[var(--accent)] select-none">—</span>
            <span>Based in: Dubai, UAE — serving clients in Tanzania</span>
          </li>
        </ul>
      </LegalSection>

      <LegalSection n={10} title="Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time as our services or applicable laws change. We
          will update the "Last updated" date above when we do. Continued use of our website or services
          after changes means you accept the updated policy.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="These Terms govern any project, service, or engagement between VutaLead and its clients — what we deliver, how proposals and payment work, who owns what, and the law that applies."
      note="This draft reflects how VutaLead actually works — project-based web and software delivery, WhatsApp-first communication, TSh pricing, and a Dubai-based founder serving Tanzanian clients — and is not legal advice. Have a local advocate review it before publishing, especially Sections 5 (Payment Terms), 7 (Intellectual Property) and 12 (Governing Law), since cross-border contract enforceability between Tanzania and the UAE is worth confirming properly."
    >
      <LegalSection n={1} title="About These Terms">
        <p>
          These Terms of Service ("Terms") govern any project, service, or engagement between VutaLead
          ("VutaLead," "we," "us") and any business, school, hospital, dispensary, or individual client
          ("you," "the Client") that engages our services.
        </p>
        <p>
          By engaging VutaLead — whether by accepting a proposal, sending a deposit, or instructing us to
          begin work — you agree to these Terms.
        </p>
      </LegalSection>

      <LegalSection n={2} title="Our Services">
        <p>
          VutaLead provides technology and digital solutions, including but not limited to: website design
          and development, web and software applications, brand and graphic design, digital marketing, SEO,
          lead generation, WhatsApp automation, payment integration, and related digital systems.
        </p>
        <p>
          The exact scope of any project will be defined in a written proposal or quotation agreed with you
          before work begins.
        </p>
      </LegalSection>

      <LegalSection n={3} title="Proposals & Quotations">
        <LegalList
          items={[
            "Prices shared on our website (for example, from TSh 800,000) are starting guides only — the final price depends on your specific requirements and will be confirmed in a written proposal.",
            "A proposal is not a binding agreement until you confirm acceptance (in writing, via WhatsApp message, email, or signed document) and any required deposit is received.",
          ]}
        />
      </LegalSection>

      <LegalSection n={4} title="Project Process">
        <p>
          Our standard process is: Contact → Discovery → Proposal → Deposit → Build → Client Review → Launch
          → Support.
        </p>
        <p>We will keep you updated at each stage, primarily via WhatsApp or email.</p>
      </LegalSection>

      <LegalSection n={5} title="Payment Terms">
        <LegalList
          items={[
            "Projects typically require a deposit before work begins, with the balance due on agreed milestones or before final launch and handover — specific terms will be stated in your proposal.",
            "Payments may be made via M-Pesa, Tigo Pesa, Airtel Money, bank transfer, or card, as agreed.",
            "Work will not be launched, handed over, or delivered in final form until payment in full is received, unless otherwise agreed in writing.",
            "Late payment may result in paused work or delayed launch.",
          ]}
        />
      </LegalSection>

      <LegalSection n={6} title="Revisions">
        <p>
          Each project includes a reasonable number of revision rounds, as specified in your proposal.
          Requests beyond the agreed scope or after project sign-off may be treated as new work and quoted
          separately.
        </p>
      </LegalSection>

      <LegalSection n={7} title="Intellectual Property">
        <LegalList
          items={[
            "Upon full and final payment, ownership of the specific website, design, or system delivered transfers to you, the Client, unless otherwise agreed in writing.",
            "VutaLead retains the right to showcase completed work (screenshots, links, and general descriptions) in our own portfolio, case studies, and marketing materials, unless you request otherwise in writing — for example, for confidential internal systems.",
            "Any third-party tools, licenses, stock assets, or platforms used in your project (for example hosting, fonts, plugins) remain subject to their own licensing terms.",
          ]}
        />
      </LegalSection>

      <LegalSection n={8} title="Client Responsibilities">
        <p>To deliver your project on time, we rely on you to:</p>
        <LegalList
          items={[
            "Provide requested content, information, and feedback in a timely manner.",
            "Respond to review requests within a reasonable time.",
            "Provide accurate information about your business or institution.",
          ]}
        />
        <p>
          Delays caused by late client feedback or missing content may extend the agreed timeline
          accordingly.
        </p>
      </LegalSection>

      <LegalSection n={9} title="Cancellations & Refunds">
        <LegalList
          items={[
            "If you cancel a project after work has begun, the deposit is non-refundable, as it covers work already committed or completed.",
            "Any additional payments made for work not yet delivered will be assessed case by case and refunded proportionally where reasonable.",
            "VutaLead reserves the right to pause or end a project if payment terms are not met.",
          ]}
        />
      </LegalSection>

      <LegalSection n={10} title="Limitation of Liability">
        <p>
          VutaLead will perform services with reasonable skill and care. However, VutaLead is not liable
          for:
        </p>
        <LegalList
          items={[
            "Indirect or consequential losses (for example lost business or lost revenue) arising from use of a delivered website or system.",
            "Downtime, errors, or issues caused by third-party services such as hosting providers, payment processors, or mobile network carriers.",
            "Content or information provided by the Client that turns out to be inaccurate.",
          ]}
        />
      </LegalSection>

      <LegalSection n={11} title="Confidentiality">
        <p>
          Both parties agree to keep confidential any non-public business information shared during a
          project, except where disclosure is required by law.
        </p>
      </LegalSection>

      <LegalSection n={12} title="Governing Law">
        <p>
          These Terms, and any project or engagement between VutaLead and the Client, are governed by the
          laws of the United Republic of Tanzania.
        </p>
        <p>
          Any dispute arising from these Terms or from services provided by VutaLead shall first be
          addressed through good-faith negotiation between the parties, and if unresolved, shall be subject
          to the exclusive jurisdiction of the courts of Tanzania.
        </p>
      </LegalSection>

      <LegalSection n={13} title="Contact Us">
        <p>Questions about these Terms:</p>
        <ul className="space-y-2">
          <li className="flex gap-3">
            <span className="text-[var(--accent)] select-none">—</span>
            <span>WhatsApp: <LegalA href={wa}>{phone}</LegalA></span>
          </li>
          <li className="flex gap-3">
            <span className="text-[var(--accent)] select-none">—</span>
            <span>Instagram: <LegalA href="https://instagram.com/vutalead">@vutalead</LegalA></span>
          </li>
          <li className="flex gap-3">
            <span className="text-[var(--accent)] select-none">—</span>
            <span>Email: <LegalA href={emailHref}>{email}</LegalA></span>
          </li>
        </ul>
      </LegalSection>

      <LegalSection n={14} title="Changes to These Terms">
        <p>
          We may update these Terms from time to time. The version in effect at the time you engage our
          services — when you confirm a proposal or make a deposit — is the version that applies to that
          project.
        </p>
      </LegalSection>
    </LegalPage>
  );
}


/* ─── Router ─── */

export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "solutions", Component: Solutions },
      { path: "services", Component: Services },
      { path: "work", Component: Work },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "privacy", Component: Privacy },
      { path: "terms", Component: Terms },
    ],
  },
]);
