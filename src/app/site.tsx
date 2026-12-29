import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, Menu, X, Mail, Plus, Building2, GraduationCap, Hospital } from "lucide-react";
import { Desk } from "./desk";
import { AgentFlow } from "./agents";
import { Tilt, Magnetic, Label, CountUp, Reveal, Wordmark, Roll, HingeWords, Coin } from "./fx";
import brandLogo from "../imports/logo-icon.png";
import founder from "../imports/founder.jpg";
import hopex from "../imports/work-hopex.jpg";
import nasya from "../imports/work-nasya.jpg";
import tcast from "../imports/work-tcast.jpg";

const CorridorGlobe = lazy(() => import("./globe"));

/* ─── Data ─── */

export const wa = "https://wa.me/255758277637?text=Hello%20VutaLead%2C%20I%27d%20like%20to%20start%20a%20project.";
const phone = "+255 758 277 637";
const email = "info@vutalead.com";
const instagram = "https://instagram.com/vutalead";
const facebook = "https://facebook.com/vutalead";

function IgIcon({ s = 20 }: { s?: number }) {
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>;
}
function FbIcon({ s = 20 }: { s?: number }) {
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V10.5H7.9v3h2.6V21h3z" /></svg>;
}
function WaIcon({ s = 20 }: { s?: number }) {
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.03 1.02-1.03 2.48s1.06 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.7.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 012.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0012.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 005.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.48-8.41z" /></svg>;
}

const navLinks = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/solutions", label: "Solutions" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const projects = [
  { name: "TCAST Cargo", tag: "Logistics & cargo", year: "Bilingual site · Dubai ⇄ Tanzania", text: "Bilingual website for a Dubai–Tanzania cargo service.", image: tcast, url: "https://tcastcargo.com", host: "tcastcargo.com", hash: "a3f91c2" },
  { name: "Hopex Express Cargo", tag: "Freight partner", year: "China · Dubai · India · Africa", text: "Multi-country freight partner covering China, Dubai, India, Tanzania and Africa.", image: hopex, url: "https://hopexgroup.co.tz", host: "hopexgroup.co.tz", hash: "7be04d9" },
  { name: "Nasya Cargo", tag: "Air & sea cargo", year: "Dark, bold brand site", text: "A bold, dark digital presence for air and sea cargo routes.", image: nasya, url: "https://nasyacargo.com", host: "nasyacargo.com", hash: "c58e1a0" },
];
const clients = ["TCAST Cargo", "Hopex Express Cargo", "Nasya Cargo", "Twiga Star Cargo", "Kitonanga Logistics", "G4 Electronics"];

const services = [
  { num: "01", name: "Build", sub: "Websites · Web apps · Custom software · E-commerce", text: "Business websites, online stores, school portals and custom web applications, built from the ground up on modern tools.", from: "TSh 800,000" },
  { num: "02", name: "Design", sub: "Brand identity · UI/UX · Graphics · Social content", text: "Logos, brand guides, interfaces and social graphics that look international and speak to your market.", from: "On quote" },
  { num: "03", name: "Grow", sub: "Digital marketing · SEO · Lead generation · Google & Meta ads", text: "Campaigns that connect you to the people already searching for what you offer, measured in leads, not likes.", from: "On quote" },
  { num: "04", name: "Automate", sub: "WhatsApp chatbots · Payments · SMS reminders · Simple CRM", text: "WhatsApp agents, payment integration, SMS reminders and a CRM shaped around how your team already works.", from: "On quote" },
];

const packages = [
  { tag: "Businesses", Icon: Building2, title: "Website + online sales", price: "800,000", features: ["Bilingual, mobile-first website", "WhatsApp-first customer contact", "Payments and practical automation", "A platform ready to scale"] },
  { tag: "Schools", Icon: GraduationCap, title: "Website + student system", price: "1,200,000", features: ["School portal with student records", "Admission and inquiry forms", "Fee tracking and SMS reminders", "Bilingual and mobile-friendly"], hot: true },
  { tag: "Hospitals & dispensaries", Icon: Hospital, title: "Website + booking system", price: "1,500,000", features: ["Online appointment booking", "Patient messages on WhatsApp", "Works on every device", "Staff and schedule management"] },
];

const steps = [
  { n: "01", t: "Talk", d: "A message on WhatsApp. We learn what you sell, who buys it and what has to work on day one.", w: "Day 1" },
  { n: "02", t: "Propose", d: "A short written proposal: scope, price and what “done” means, before any work starts.", w: "Week 1" },
  { n: "03", t: "Build", d: "We design and build in the open, sharing live links as pages come together.", w: "Weeks 2–5" },
  { n: "04", t: "Launch & support", d: "Go live on your domain, then we stay on to fix, extend and grow it with you.", w: "Week 6+" },
];

const stack = ["React", "Next.js", "TypeScript", "Tailwind", "Supabase", "Vercel", "n8n", "WhatsApp Cloud API", "Figma", "Google Ads", "Meta Ads", "Base44"];

const faqs = [
  { q: "Is the price fixed?", a: "Each package has a starting price. Your final price depends on scope, and you get it in writing before any work begins." },
  { q: "Can my site be in Swahili and English?", a: "Yes. Every site we build is bilingual by default and designed mobile-first, for the people who will actually use it." },
  { q: "Can you connect WhatsApp and payments?", a: "Yes. WhatsApp chatbots, payment gateway integration, SMS reminders and a simple CRM are part of our Automate service." },
  { q: "Where are you based?", a: "VutaLead is based in Makumbusho, Kinondoni, Dar es Salaam, and works with businesses, schools and health providers across Tanzania and East Africa." },
  { q: "How do we start?", a: "Send a message on WhatsApp. No long forms: we reply, ask a few questions and send you a clear next step." },
];

/* ─── Primitives ─── */

function Btn({ to, href, children, ghost }: { to?: string; href?: string; children: ReactNode; ghost?: boolean }) {
  const cls = `btn ${ghost ? "btn-ghost" : "btn-solid"}`;
  const inner = (
    <>
      {children}
      <span className="arr"><ArrowRight size={17} /></span>
    </>
  );
  return (
    <Magnetic>
      {to ? (
        <Link to={to} className={cls}>{inner}</Link>
      ) : (
        <a href={href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>
      )}
    </Magnetic>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return <section className="wrap pt-[clamp(120px,14vw,180px)] pb-[clamp(88px,12vw,140px)]">{children}</section>;
}

function Head({ label, title, side }: { label: string; title: ReactNode; side?: ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-20">
      <div>
        <Label>{label}</Label>
        <h2 className="h-sec max-w-[14ch]">{title}</h2>
      </div>
      {side}
    </div>
  );
}

/* ─── Layout ─── */

export function Layout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0 });
  }, [loc.pathname]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] overflow-x-clip">
      <a href="#main" className="skip btn btn-solid">Skip to content</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-[rgba(10,12,15,.82)] backdrop-blur-xl border-b border-[var(--line)]" : "border-b border-transparent"}`}>
        <nav className="wrap h-[84px] flex items-center justify-between gap-6">
          <Link to="/" aria-label="VutaLead home" className="logo-3d roll-host flex items-center gap-3 shrink-0">
            <img src={brandLogo} alt="" className="h-11 w-11 md:h-[52px] md:w-[52px] object-contain" />
            <span className="text-[21px] md:text-[23px] font-semibold tracking-tight"><Roll>vuta.lead</Roll></span>
          </Link>
          <div className="hidden lg:flex items-center gap-8 nav-3d">
            {navLinks.map(({ to, label }) => (
              <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}><Roll>{label}</Roll></NavLink>
            ))}
          </div>
          <span className="hidden lg:block"><a href={wa} target="_blank" rel="noreferrer" className="pill hover:border-[var(--accent)] transition-colors">
            <span className="dot" /> Booking projects for 2027
          </a></span>
          <button type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} className="lg:hidden w-11 h-11 grid place-items-center rounded-full border border-[var(--line)]">
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }} className="lg:hidden wrap pb-8 h-[calc(100dvh-84px)] flex flex-col">
              {[{ to: "/", label: "Home" }, ...navLinks].map(({ to, label }, i) => (
                <motion.div key={to} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i, duration: 0.3 }}>
                  <Link to={to} className="flex items-center justify-between border-b border-[var(--line)] py-5 text-3xl font-semibold tracking-tight">
                    {label} <ArrowRight size={20} className="text-[var(--accent)]" />
                  </Link>
                </motion.div>
              ))}
              <div className="mt-auto pt-8"><a href={wa} target="_blank" rel="noreferrer" className="btn btn-solid w-full justify-center">Start on WhatsApp</a></div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main"><Outlet /></main>

      <footer className="border-t border-[var(--line)] pt-[clamp(80px,10vw,130px)] pb-10">
        <div className="wrap">
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-14">
            <div>
              <Label>booking projects for 2027</Label>
              <h2 className="h-sec"><HingeWords text={"Got a system\nto build?"} /></h2>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Btn href={wa}>Start on WhatsApp</Btn>
                <a href={`mailto:${email}`} className="link-u">{email}</a>
              </div>
              <div className="mt-10 flex items-center gap-3">
                <Coin href={wa} label="WhatsApp"><WaIcon /></Coin>
                <Coin href={instagram} label="Instagram"><IgIcon /></Coin>
                <Coin href={facebook} label="Facebook"><FbIcon /></Coin>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-[15px]">
              <FootCol title="Pages" items={navLinks.map((n) => [n.label, n.to])} />
              <FootCol title="Elsewhere" items={[["WhatsApp", wa], ["Instagram", instagram], ["Facebook", facebook], ["Email", `mailto:${email}`]]} />
              <div>
                <p className="mono text-[12px] text-[var(--accent)] mb-5">Studio</p>
                <ul className="space-y-3 text-[#c7ccd3]"><li>Makumbusho, Kinondoni</li><li>Dar es Salaam, Tanzania</li><li><a href="tel:+255758277637" className="foot-link"><Roll>{phone}</Roll></a></li></ul>
              </div>
            </div>
          </div>
          <div className="mt-[clamp(70px,9vw,120px)]"><Wordmark text="vutalead" /></div>
          <div className="mt-10 flex flex-col sm:flex-row justify-between gap-4 mono text-[12px] text-[var(--dim)]">
            <p>© 2026 VutaLead Digital Agency. Built in Dar es Salaam for Tanzania.</p>
            <p className="flex gap-5"><Link to="/privacy" className="hover:text-[var(--ink)] transition-colors">Privacy</Link><Link to="/terms" className="hover:text-[var(--ink)] transition-colors">Terms</Link></p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FootCol({ title, items }: { title: string; items: string[][] }) {
  return (
    <div>
      <p className="mono text-[12px] text-[var(--accent)] mb-5">{title}</p>
      <ul className="space-y-3">
        {items.map(([l, h]) => (
          <li key={l}>
            {h.startsWith("/") ? <Link to={h} className="foot-link"><ArrowRight size={14} /><Roll>{l}</Roll></Link> : <a href={h} target="_blank" rel="noreferrer" className="foot-link"><ArrowUpRight size={14} /><Roll>{l}</Roll></a>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── Sections (shared by pages) ─── */

function Hero() {
  const [cur, setCur] = useState(0);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setCur((c) => (c + 1) % projects.length), 4200);
    return () => clearInterval(id);
  }, [reduce, paused]);
  const p = projects[cur];

  return (
    <section className="relative min-h-[100svh] flex flex-col pt-[84px] overflow-hidden" data-enter>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_40%,rgba(20,198,222,.10),transparent_70%)]" />
        <div className="absolute right-[-18vw] lg:right-[-6vw] top-[4%] w-[min(96vw,880px)] aspect-square opacity-90 pointer-events-auto"><Suspense fallback={null}><CorridorGlobe /></Suspense></div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--bg)_18%,transparent_62%)] lg:bg-[linear-gradient(90deg,var(--bg)_8%,transparent_55%)]" />
      </div>

      <div className="wrap relative flex-1 flex flex-col justify-center py-14 pointer-events-none">
        <p className="label enter" style={{ animationDelay: "60ms" }}>// VutaLead — technology & digital partner, Dar es Salaam, Tanzania</p>
        <h1 className="h-display enter" style={{ animationDelay: "140ms", fontSize: "clamp(46px,7.6vw,110px)" }}>
          We build the tech.<br /><span className="h-outline">You lead the growth.</span>
        </h1>
        <div className="enter mt-10 flex flex-col md:flex-row md:items-end gap-8 md:gap-14" style={{ animationDelay: "320ms" }}>
          <p className="lede max-w-[44ch]">Websites, systems and WhatsApp automation for businesses, schools and hospitals across Tanzania. Bilingual, mobile-first, and live on real domains.</p>
          <div className="flex flex-wrap gap-3 shrink-0 pointer-events-auto">
            <Btn href={wa}>Start a project</Btn>
            <Btn to="/work" ghost>See the work</Btn>
          </div>
        </div>
      </div>

      <div className="wrap relative pb-10 enter" style={{ animationDelay: "480ms" }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="flex flex-wrap justify-between gap-3 mono text-[12px] mb-5">
          <AnimatePresence mode="wait">
            <motion.p key={p.hash} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="text-[var(--muted)]">
              ⎇ main · <span className="text-[var(--accent)]">{p.hash}</span> <span className="text-[var(--ink)]">feat: {p.name} live</span>
            </motion.p>
          </AnimatePresence>
          <a href={p.url} target="_blank" rel="noreferrer" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
            {p.host} · {p.tag} · <span className="text-[var(--accent)]">Visit site ↗</span>
          </a>
        </div>
        <div className="relative">
          <div className="tl-track absolute left-[6px] right-[6px] top-[6px]">
            <span className="tl-fill" style={{ transform: `scaleX(${cur / (projects.length - 1)})` }} />
          </div>
          <div className="relative flex justify-between">
            {projects.map((x, i) => (
              <button key={x.name} type="button" onClick={() => setCur(i)} className={`tl-node ${i <= cur ? "done" : ""} ${i === cur ? "cur" : ""}`} aria-label={`Show ${x.name}`}>
                <b />
                <span className="hidden sm:block">{x.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientMarquee() {
  const row = [...clients, ...clients];
  return (
    <section className="border-y border-[var(--line)] py-6 marquee" aria-label="Clients">
      <div className="marquee-row">
        {row.map((c, i) => (
          <span key={i} className="flex items-center gap-4 text-[clamp(20px,2.2vw,28px)] font-medium text-[#cfd5dc] whitespace-nowrap">
            <i className="w-2 h-2 rounded-[2px] bg-[var(--accent)]" />{c}
          </span>
        ))}
      </div>
    </section>
  );
}

function WhatWeDo() {
  const stats: [number, string, string][] = [[4, "+", "Years building"], [6, "", "Live client sites"], [3, "", "Sectors served"], [2, "", "Languages, every site"]];
  return (
    <section className="sec">
      <div className="wrap grid lg:grid-cols-2 gap-14 lg:gap-24">
        <div>
          <Label>what we do</Label>
          <h2 className="h-sec">We build the systems your business runs on.</h2>
        </div>
        <div>
          <p className="lede">From cargo companies to schools and dispensaries, we design, build and run the digital side: the website customers find, the system staff use every day, and the WhatsApp line that never sleeps. You work with the builder directly, not a chain of account managers.</p>
          <div className="mt-12 grid grid-cols-2 gap-x-8">
            {stats.map(([n, s, l]) => (
              <div key={l} className="border-t border-[var(--line)] pt-6 pb-10">
                <p className="text-[clamp(48px,5.4vw,72px)] font-semibold tracking-[-0.04em] leading-none"><CountUp to={n} suffix={s} /></p>
                <p className="mono text-[12px] text-[var(--muted)] mt-3">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, i }: { p: (typeof projects)[number]; i: number }) {
  return (
    <Reveal delay={i * 0.08}>
      <a href={p.url} target="_blank" rel="noreferrer" className="block group" aria-label={`${p.name}, opens ${p.host}`}>
        <Tilt>
          <div className="frame" style={{ transformStyle: "preserve-3d" }}>
            <div className="frame-bar z-pop-sm z-pop"><i /><i /><i /><span className="ml-2 mono text-[11px] text-[var(--dim)]">{p.host}</span></div>
            <div className="frame-img z-pop"><img src={p.image} alt={`${p.name} website by VutaLead`} loading="lazy" /></div>
          </div>
        </Tilt>
        <div className="mt-6 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[clamp(22px,2vw,28px)] font-semibold tracking-tight">{p.name}</h3>
            <p className="mono text-[12px] text-[var(--muted)] mt-1.5">{p.tag} · {p.year}</p>
          </div>
          <span className="mono text-[12px] text-[var(--accent)] inline-flex items-center gap-1 pt-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">Visit <ArrowUpRight size={14} /></span>
        </div>
      </a>
    </Reveal>
  );
}

function SelectedWork({ all }: { all?: boolean }) {
  return (
    <section className={all ? "" : "sec pt-0"}>
      <div className={all ? "" : "wrap"}>
        {!all && <Head label="selected work" title="Sites real customers use every day." side={<Link to="/work" className="link-u self-start md:self-end">All projects →</Link>} />}
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-16">
          {projects.map((p, i) => (
            <div key={p.name} className={!all && i === 0 ? "md:col-span-2" : ""}><ProjectCard p={p} i={i} /></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudy() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const reduce = useReducedMotion();
  const rx = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const ry = useTransform(scrollYProgress, [0, 1], [-22, -6]);
  const sc = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  return (
    <section ref={ref} className="sec border-y border-[var(--line)] overflow-hidden bg-[radial-gradient(ellipse_50%_60%_at_80%_50%,rgba(20,198,222,.08),transparent_70%)]">
      <div className="wrap grid lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-20 items-center">
        <div>
          <Label>case study — TCAST Cargo</Label>
          <h2 className="h-sec max-w-[14ch]">One cargo route. Two languages. Zero confusion.</h2>
          <p className="lede max-w-[46ch] mt-6">TCAST moves goods between Dubai and Tanzania. We gave them a bilingual site customers trust at first glance, with WhatsApp as the front door for quotes and tracking questions.</p>
          <div className="mt-10 grid grid-cols-2 gap-6 max-w-[460px]">
            {[["Role", "Design & build"], ["Stack", "React · Vite"], ["Languages", "English · Swahili"], ["Contact", "WhatsApp-first"]].map(([k, v]) => (
              <div key={k} className="border-t border-[var(--line)] pt-4"><p className="mono text-[12px] text-[var(--muted)]">{k}</p><p className="mt-2 text-lg font-medium">{v}</p></div>
            ))}
          </div>
          <div className="mt-10"><Btn href="https://tcastcargo.com" ghost>Visit tcastcargo.com</Btn></div>
        </div>
        <div className="persp">
          <motion.div style={reduce ? {} : { rotateX: rx, rotateY: ry, scale: sc, transformStyle: "preserve-3d" }}>
            <Tilt max={5}>
              <div className="frame shadow-[0_60px_120px_-40px_rgba(0,0,0,.9)]" style={{ transformStyle: "preserve-3d" }}>
                <div className="frame-bar"><i /><i /><i /><span className="ml-2 mono text-[11px] text-[var(--dim)]">tcastcargo.com</span></div>
                <div className="frame-img z-pop"><img src={tcast} alt="TCAST Cargo homepage" loading="lazy" /></div>
              </div>
            </Tilt>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServiceRows() {
  return (
    <div>
      {services.map((s) => (
        <Link key={s.num} to="/contact" className="svc">
          <span className="mono text-[13px] text-[var(--accent)] pt-2">{s.num}</span>
          <h3 className="svc-title text-[clamp(28px,3vw,40px)] font-semibold tracking-tight flex items-center gap-3">
            {s.name} <ArrowUpRight className="svc-arrow" size={26} />
          </h3>
          <div>
            <p className="text-[#d3d8de] leading-relaxed">{s.text}</p>
            <p className="mono text-[12px] text-[var(--dim)] mt-3">{s.sub}</p>
          </div>
          <p className="mono text-[13px] text-[#cfd5dc] md:text-right pt-2">{s.from === "On quote" ? s.from : `from ${s.from}`}</p>
        </Link>
      ))}
      <div className="border-t border-[var(--line)]" />
    </div>
  );
}

function ServicesSection() {
  return (
    <section className="sec">
      <div className="wrap">
        <Head label="services" title="Four ways we can help." />
        <ServiceRows />
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section className="sec pt-0">
      <div className="wrap grid lg:grid-cols-[1.15fr_0.85fr] gap-14 lg:gap-20 items-center">
        <Desk />
        <div>
          <Label>stack</Label>
          <h2 className="h-sec">Proven tools, chosen on purpose.</h2>
          <p className="lede mt-6 max-w-[46ch]">We pick the stack for your team, not for our CV: typed code, fast hosting, and systems the next developer can pick up without a manual.</p>
          <div className="mt-8 flex flex-wrap gap-2.5">{stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

function Agents() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="grid lg:grid-cols-[1fr_0.9fr] gap-10 items-end mb-14 md:mb-16">
          <div>
            <Label>ai agents</Label>
            <h2 className="h-sec max-w-[13ch]">Agents that answer while you sleep.</h2>
          </div>
          <div>
            <p className="lede">We build AI sales agents on n8n that talk to your customers on WhatsApp, Instagram and Facebook, in Swahili or English. They answer questions, recommend the right service, save every lead and hand the hot ones to your team.</p>
            <div className="mt-6 flex flex-wrap gap-2.5">{["Replies in Swahili & English", "Saves every lead", "Hands off to a human"].map((x) => <span key={x} className="chip">{x}</span>)}</div>
          </div>
        </div>
        <AgentFlow />
        <div className="mt-10"><Btn href={wa}>Get an agent for your business</Btn></div>
      </div>
    </section>
  );
}

function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  return (
    <section className="sec sec-alt">
      <div className="wrap" ref={ref}>
        <Head label="how we work" title="From first message to live site." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
          {steps.map((s, i) => (
            <Tilt key={s.n} max={10} style={{ height: "100%" }} className="h-full">
              <div className="step-card">
                <div className="step-line"><StepFill p={scrollYProgress} i={i} /></div>
                <div style={{ perspective: 600 }} className="mt-8">
                  <motion.p
                    className="step-num text-[clamp(56px,6vw,80px)] font-semibold tracking-[-0.05em] leading-none text-[var(--accent)]"
                    initial={{ rotateX: -90, opacity: 0 }}
                    whileInView={{ rotateX: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.9, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] }}
                  >{s.n}</motion.p>
                </div>
                <div className="step-text">
                  <h3 className="mt-5 text-2xl font-semibold">{s.t}</h3>
                  <p className="mt-3 text-[var(--muted)] leading-relaxed">{s.d}</p>
                  <p className="mono text-[12px] text-[var(--dim)] mt-5">{s.w}</p>
                </div>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

function StepFill({ p, i }: { p: ReturnType<typeof useScroll>["scrollYProgress"]; i: number }) {
  const s = useTransform(p, [i / 4, (i + 1) / 4], [0, 1]);
  return <motion.span style={{ scaleX: s }} />;
}

function WhoAmI() {
  return (
    <section className="sec">
      <div className="wrap grid lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-24 items-center">
        <Tilt max={7}>
          <div className="relative overflow-hidden rounded-[20px] border border-[var(--line)]" style={{ transformStyle: "preserve-3d" }}>
            <img src={founder} alt="Abdulrazaq Juma, founder of VutaLead" className="w-full aspect-[0.8] object-cover object-top" loading="lazy" />
            <div className="z-pop absolute left-5 bottom-5 pill bg-[rgba(10,12,15,.8)] backdrop-blur"><span className="dot" /> Replies on WhatsApp</div>
          </div>
        </Tilt>
        <div>
          <Label>whoami</Label>
          <h2 className="h-sec">Hi, I'm Abdulrazaq.</h2>
          <div className="lede mt-7 space-y-5 max-w-[54ch]">
            <p>I founded VutaLead to bring real technical capability together with a close understanding of the Tanzanian market, so local businesses get international-standard work.</p>
            <p>From cargo logistics to school systems and hospital booking, we build the digital infrastructure Tanzanian organisations run on: bilingual by default, mobile-first, made for the people who use it every day.</p>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-[560px]">
            {[["Based in", "Makumbusho, Kinondoni, Dar es Salaam"], ["Building since", "4+ years"], ["Education", "Computer Science"]].map(([k, v]) => (
              <div key={k} className="border-t border-[var(--line)] pt-4"><p className="mono text-[12px] text-[var(--muted)]">{k}</p><p className="mono text-[13px] mt-2">{v}</p></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {packages.map(({ tag, Icon, title, price, features, hot }, i) => (
        <Reveal key={tag} delay={i * 0.08} className="h-full">
          <Tilt max={6} className="h-full" style={{ height: "100%" }}>
            <div className={`price ${hot ? "hot" : ""}`} style={{ transformStyle: "preserve-3d" }}>
              <div className="flex items-center justify-between">
                <p className="mono text-[12px] text-[var(--accent)]">{tag}</p>
                <span className="z-pop w-10 h-10 rounded-xl grid place-items-center bg-[rgba(20,198,222,.1)] text-[var(--accent)]"><Icon size={19} /></span>
              </div>
              <p className="z-pop-sm z-pop mt-7 text-[clamp(34px,3.2vw,44px)] font-semibold tracking-[-0.03em] leading-none"><span className="text-[17px] text-[var(--muted)] font-normal mr-1.5">TSh</span>{price}</p>
              <p className="mt-3 text-[var(--muted)]">{title}</p>
              <ul className="mt-7 pt-7 border-t border-[var(--line)] space-y-3 flex-1">
                {features.map((f) => <li key={f} className="flex gap-3 mono text-[13px] text-[#d3d8de]"><Check size={15} className="text-[var(--accent)] mt-0.5 shrink-0" />{f}</li>)}
              </ul>
              <p className="mono text-[11px] text-[var(--dim)] mt-6">Starting price · final quote depends on scope</p>
              <div className="mt-6"><Btn href={wa} ghost={!hot}>Start with {tag.split(" ")[0]}</Btn></div>
            </div>
          </Tilt>
        </Reveal>
      ))}
    </div>
  );
}

function PricingSection() {
  return (
    <section className="sec">
      <div className="wrap">
        <Head label="ways to work together" title={<>Clear prices.<br />No surprises.</>} />
        <Pricing />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="sec pt-0">
      <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-14">
        <div>
          <Label>faq</Label>
          <h2 className="h-sec">Before you ask.</h2>
        </div>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<span className="pm"><Plus size={15} /></span></summary>
              <p>{f.a}</p>
            </details>
          ))}
          <div className="border-t border-[var(--line)]" />
        </div>
      </div>
    </section>
  );
}

/* ─── Pages ─── */

export function Home() {
  return (
    <>
      <Hero />
      <ClientMarquee />
      <WhatWeDo />
      <SelectedWork />
      <CaseStudy />
      <ServicesSection />
      <Agents />
      <Stack />
      <Process />
      <WhoAmI />
      <PricingSection />
      <Faq />
    </>
  );
}

function PageHead({ label, title, lede }: { label: string; title: ReactNode; lede?: string }) {
  return (
    <div className="mb-16 md:mb-24 grid lg:grid-cols-[1.3fr_0.7fr] gap-8 items-end">
      <div>
        <p className="label enter">// {label}</p>
        <h1 className="h-display enter" style={{ animationDelay: "100ms", fontSize: "clamp(46px,7vw,100px)" }}>{title}</h1>
      </div>
      {lede && <p className="lede enter" style={{ animationDelay: "240ms" }}>{lede}</p>}
    </div>
  );
}

export function Work() {
  return (
    <>
      <Page>
        <PageHead label="work" title={<>Real sites,<br /><span className="h-outline">doing real work.</span></>} lede="Each launch is built around the people who will actually use it, and every one is live on its own domain today." />
        <SelectedWork all />
      </Page>
      <ClientMarquee />
      <CaseStudy />
    </>
  );
}

export function Services() {
  return (
    <>
      <Page>
        <PageHead label="services" title={<>Idea to<br /><span className="h-outline">operations.</span></>} lede="A practical digital partner: we build it, make it look right, bring customers to it and automate the busywork." />
        <ServiceRows />
      </Page>
      <Agents />
      <Process />
      <Stack />
    </>
  );
}

export function Solutions() {
  return (
    <>
      <Page>
        <PageHead label="solutions" title={<>Systems for<br /><span className="h-outline">work that matters.</span></>} lede="Focused packages for businesses, schools and health providers across Tanzania, each with a clear starting price." />
        <Pricing />
      </Page>
      <Faq />
    </>
  );
}

export function About() {
  return (
    <>
      <Page>
        <PageHead label="about" title={<>Built in Dar es Salaam.<br /><span className="h-outline">Focused on Tanzania.</span></>} />
      </Page>
      <div className="-mt-[clamp(140px,16vw,220px)]"><WhoAmI /></div>
      <WhatWeDo />
    </>
  );
}

export function Contact() {
  const cards = [
    { title: "WhatsApp", text: "Fastest reply, usually within hours.", value: phone, href: wa, cta: "Chat now", hot: true },
    { title: "Instagram", text: "Follow @vutalead for new work.", value: "@vutalead", href: "https://instagram.com/vutalead", cta: "Follow" },
    { title: "Email", text: "For briefs, quotes and documents.", value: email, href: `mailto:${email}`, cta: "Write" },
  ];
  return (
    <Page>
      <PageHead label="contact" title={<>Let's start<br /><span className="h-outline">your project.</span></>} lede="Send a message and we reply quickly. No long forms, just a real conversation about what you need." />
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="block">
              <Tilt max={8}>
                <div className={`price ${c.hot ? "hot" : ""} min-h-[300px]`} style={{ transformStyle: "preserve-3d" }}>
                  <span className="z-pop w-12 h-12 rounded-full grid place-items-center bg-[rgba(20,198,222,.1)] text-[var(--accent)]">{c.title === "Email" ? <Mail size={20} /> : <ArrowUpRight size={20} />}</span>
                  <h2 className="z-pop-sm z-pop mt-8 text-3xl font-semibold tracking-tight">{c.title}</h2>
                  <p className="mt-2 text-[var(--muted)]">{c.text}</p>
                  <p className="mono text-[13px] mt-auto pt-8 text-[var(--accent)] flex items-center justify-between">{c.value}<span className="inline-flex items-center gap-1 text-[var(--ink)]">{c.cta} <ArrowRight size={14} /></span></p>
                </div>
              </Tilt>
            </a>
          </Reveal>
        ))}
      </div>
    </Page>
  );
}
