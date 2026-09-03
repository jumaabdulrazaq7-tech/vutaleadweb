import { useState, type ReactNode } from "react";
import { Link, NavLink, Outlet, createBrowserRouter } from "react-router";
import { motion } from "motion/react";
import {
  ArrowRight, ArrowUpRight, Check, Menu, X, Mail,
  Building2, GraduationCap, Hospital,
} from "lucide-react";

function WhatsAppIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function InstagramIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import brandLogo from "../imports/20260210_201349_0000-1.png";
import founder from "../imports/founder.jpg";
import hopex from "../imports/work-hopex.jpg";
import nasya from "../imports/work-nasya.jpg";
import tcast from "../imports/work-tcast.jpg";

const wa = "https://wa.me/255758277637?text=Hello%20VutaLead%2C%20I%27d%20like%20to%20start%20a%20project.";

const phone = "+255 758 277 637";
const email = "info@vutalead.com";
const emailHref = "mailto:info@vutalead.com";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/solutions", label: "Solutions" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
];

const allProjects = [
  { name: "TCAST Cargo", tag: "Logistics & Cargo", text: "Bilingual website for a Dubai–Tanzania cargo service.", image: tcast, url: "https://tcastcargo.com" },
  { name: "Hopex Express Cargo", tag: "Freight Partner", text: "Multi-country freight partner covering China, Dubai, India, Tanzania and Africa.", image: hopex, url: "https://hopexgroup.co.tz" },
  { name: "Nasya Cargo", tag: "Logistics & Cargo", text: "A bold, dark digital presence for air and sea cargo routes.", image: nasya, url: "https://nasyacargo.com" },
];

/* ─── Shared primitives ─── */

function GridBg() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(8,185,215,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(8,185,215,0.3) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
    </div>
  );
}

function Glows() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-52 right-[-12rem] h-[38rem] w-[38rem] rounded-full bg-cyan-500/[0.07] blur-[130px]" />
      <div className="absolute top-[48rem] -left-56 h-[30rem] w-[30rem] rounded-full bg-cyan-500/[0.04] blur-[110px]" />
    </div>
  );
}

function SectionHeader({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-14">
      <p className="text-cyan-400 font-mono text-[11px] tracking-[0.22em] uppercase mb-4">{label}</p>
      <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-5">{title}</h2>
      {subtitle && <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>}
    </div>
  );
}

function GlassCard({ children, className = "", hover = false }: { children: ReactNode; className?: string; hover?: boolean }) {
  return (
    <div
      className={`bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-xl ${
        hover ? "hover:border-cyan-500/30 hover:bg-white/[0.07] transition-all duration-300 cursor-pointer" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

function Mark() {
  return (
    <ImageWithFallback
      src={brandLogo}
      alt="VutaLead Digital Agency"
      className="h-14 w-auto object-contain"
    />
  );
}

function Page({ children }: { children: ReactNode }) {
  return (
    <section className="min-h-[calc(100vh-5rem)] max-w-7xl mx-auto px-6 py-24 lg:py-32">
      {children}
    </section>
  );
}

/* ─── Layout ─── */

function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      <Glows />

      {/* Sticky header */}
      <header className="sticky top-0 z-50 bg-[#0a0a0f]/90 backdrop-blur-lg border-b border-white/[0.06]">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" aria-label="VutaLead home">
            <Mark />
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `text-sm transition-colors relative group ${isActive ? "text-cyan-400" : "text-gray-400 hover:text-white"}`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-cyan-400 transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-bold rounded-lg transition-colors"
            >
              Let's talk <ArrowRight size={15} />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="lg:hidden w-11 h-11 flex items-center justify-center bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 rounded-lg transition-all"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile menu */}
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden border-t border-white/[0.06] bg-[#0a0a0f] px-6 pb-6"
          >
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-white/[0.06] py-4 text-gray-300 hover:text-cyan-400 transition-colors"
              >
                {label}
                <ArrowRight size={16} className="text-cyan-400" />
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex items-center gap-2 px-5 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-sm font-bold transition-colors"
            >
              Let's talk
            </Link>
          </motion.div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/[0.06] bg-[#0a0a0f]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Link to="/">
            <Mark />
          </Link>
          <p className="text-gray-500 text-sm text-center">
            © 2026 VutaLead Digital Agency. Build & Grow Technology Partner.
          </p>
          <div className="flex gap-3">
            <a
              href="https://instagram.com/vutalead"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 rounded-lg transition-all"
            >
              <InstagramIcon size={18} className="text-gray-400" />
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 rounded-lg transition-all"
            >
              <WhatsAppIcon size={18} className="text-gray-400" />
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-gray-500">
          <Link to="/privacy" className="hover:text-cyan-400 transition-colors">Privacy Policy</Link>
          <span aria-hidden="true">·</span>
          <Link to="/terms" className="hover:text-cyan-400 transition-colors">Terms of Service</Link>
        </div>
      </footer>
    </div>
  );
}

/* ─── Home ─── */

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-screen flex items-center px-6 pt-20 relative overflow-hidden">
        <GridBg />
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-14 items-center relative z-10">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-7"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm"
            >
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              Technology & Digital Solutions · Tanzania
            </motion.div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.93]">
                We build the technology.
                <span className="block text-cyan-400 mt-2">We lead the growth.</span>
              </h1>
              <p className="text-gray-400 text-lg max-w-lg leading-relaxed">
                VutaLead partners with businesses, schools, and hospitals across Tanzania to build
                the systems they run on — and the marketing that grows them.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-1">
              <motion.a
                href={wa}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors font-semibold"
              >
                <WhatsAppIcon size={18} /> Start on WhatsApp
              </motion.a>
              <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors font-semibold"
                >
                  See our work <ArrowRight size={18} />
                </Link>
              </motion.span>
            </div>
          </motion.div>

          {/* Right — floating project preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden md:block relative"
          >
            <div className="absolute -inset-6 rounded-3xl bg-cyan-500/[0.05] blur-3xl" />
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <GlassCard className="p-2 overflow-hidden rounded-2xl">
                <div className="flex h-8 items-center gap-1.5 px-3 mb-2">
                  <i className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                  <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="ml-2 text-[11px] text-gray-500 font-mono">tcastcargo.com</span>
                </div>
                <ImageWithFallback
                  src={tcast}
                  alt="TCAST Cargo website by VutaLead"
                  className="aspect-[1.78] w-full rounded-lg object-cover object-top"
                />
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-cyan-400 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Live clients bar */}
      <section className="py-8 px-6 border-y border-white/[0.06] bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <p className="text-gray-500 font-mono text-[10px] uppercase tracking-[0.2em] mb-4">
            Real, live projects — not mockups
          </p>
          <div className="flex flex-wrap gap-3">
            {["TCAST Cargo", "Hopex Express Cargo", "Nasya Cargo", "Twiga Star Cargo", "Kitonanga Logistics", "G4 Electronics"].map((x) => (
              <span
                key={x}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs hover:border-cyan-500/30 hover:text-gray-300 transition-all"
              >
                {x}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="What we do"
            title="Everything your organization needs"
            subtitle="A full-service digital partner from brand to build to growth."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { num: "01", title: "Build", desc: "Websites, web apps, custom software and e-commerce platforms built to perform." },
              { num: "02", title: "Design", desc: "Brand identity, UI/UX, graphics, and social content that looks international." },
              { num: "03", title: "Grow", desc: "Digital marketing, SEO, lead generation and paid ads that bring real results." },
              { num: "04", title: "Automate", desc: "WhatsApp chatbots, payment integration, SMS reminders and simple CRM systems." },
            ].map(({ num, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
              >
                <Link to="/services">
                  <GlassCard hover className="p-7 h-full group">
                    <p className="text-cyan-400 font-mono text-xs mb-10">{num}</p>
                    <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
                    <p className="text-gray-400 text-sm leading-6">{desc}</p>
                    <ArrowRight size={18} className="mt-8 text-cyan-400 transition-transform group-hover:translate-x-1" />
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured work — auto-scrolling carousel */}
      <section className="py-24 relative border-t border-white/[0.06] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <div className="flex items-center justify-between">
            <SectionHeader label="Selected work" title="Projects we're proud of" />
            <Link
              to="/work"
              className="hidden md:inline-flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors shrink-0 -mt-2"
            >
              View all <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Carousel track — duplicated for seamless loop */}
        <div className="relative">
          {/* Fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#0a0a0f] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#0a0a0f] to-transparent" />

          <div
            className="flex gap-6"
            style={{
              animation: "scroll-left 22s linear infinite",
              width: "max-content",
            }}
          >
            {[...allProjects, ...allProjects].map(({ name, tag, text, image, url }, i) => (
              <a
                key={`${name}-${i}`}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-xl border border-white/10 hover:border-cyan-500/30 bg-white/[0.03] transition-all duration-300 shrink-0"
                style={{ width: "420px" }}
              >
                <div className="overflow-hidden">
                  <ImageWithFallback
                    src={image}
                    alt={`${name} website`}
                    className="w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                    style={{ height: "240px" }}
                  />
                </div>
                <div className="p-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-cyan-400 font-mono text-[10px] uppercase tracking-[0.15em] mb-2">{tag}</p>
                    <h3 className="text-white font-bold text-lg mb-1">{name}</h3>
                    <p className="text-gray-400 text-sm leading-6">{text}</p>
                  </div>
                  <ArrowUpRight className="text-cyan-400 shrink-0" size={20} />
                </div>
              </a>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes scroll-left {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>
    </>
  );
}

/* ─── Solutions ─── */

function Solutions() {
  const packages = [
    {
      tag: "For Businesses",
      Icon: Building2,
      title: "Website + Online Sales",
      price: "TSh 800,000",
      features: [
        "Bilingual, mobile-responsive website",
        "WhatsApp-first customer communication",
        "Payments and practical automation",
        "A clear platform ready to scale",
      ],
    },
    {
      tag: "For Schools",
      Icon: GraduationCap,
      title: "Website + Student System",
      price: "TSh 1,200,000",
      features: [
        "School portal with student records",
        "Admission and inquiry forms",
        "Fee tracking and SMS reminders",
        "Bilingual and mobile-friendly",
      ],
    },
    {
      tag: "For Hospitals & Dispensaries",
      Icon: Hospital,
      title: "Website + Booking System",
      price: "TSh 1,500,000",
      features: [
        "Online appointment booking",
        "Patient communication via WhatsApp",
        "Responsive for all devices",
        "Staff and schedule management",
      ],
    },
  ];

  return (
    <Page>
      <SectionHeader
        label="Solutions"
        title="Digital systems for the work that matters."
        subtitle="Focused packages for businesses, schools, and health providers across Tanzania."
      />
      <div className="grid md:grid-cols-3 gap-6">
        {packages.map(({ tag, Icon, title, price, features }, i) => (
          <motion.div
            key={tag}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
          >
            <GlassCard hover className="p-7 h-full">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-6">
                <Icon size={22} className="text-cyan-400" />
              </div>
              <p className="text-cyan-400 font-mono text-[10px] uppercase tracking-[0.18em] mb-3">{tag}</p>
              <h3 className="text-2xl font-bold text-white mb-6">{title}</h3>
              <ul className="space-y-3">
                {features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-gray-400">
                    <Check size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-10 pt-6 border-t border-white/[0.06]">
                <p className="text-cyan-400 font-mono text-sm font-bold">From {price}</p>
                <p className="text-gray-500 text-xs mt-1">Final price depends on scope.</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
      <div className="mt-14 text-center">
        <a
          href={wa}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-semibold transition-colors"
        >
          <WhatsAppIcon size={18} /> Discuss your project on WhatsApp
        </a>
      </div>
    </Page>
  );
}

/* ─── Services ─── */

function Services() {
  const capabilities = [
    {
      num: "01",
      name: "Build",
      tags: "Websites · Web Applications · Custom Software · E-commerce Stores",
      para: "We develop websites and digital systems from the ground up using modern technologies. Whether it's a business website, an e-commerce store, a school management portal, or a custom web application — we build it to perform reliably and scale with your growth.",
    },
    {
      num: "02",
      name: "Design",
      tags: "Brand Identity · UI/UX Design · Graphic Design · Social Content",
      para: "Your brand is the first impression. We create identities that stand out — logos, brand guides, UI/UX interfaces, social media graphics, and digital content that looks internationally professional and speaks clearly to your audience.",
    },
    {
      num: "03",
      name: "Grow",
      tags: "Digital Marketing · SEO · Lead Generation · Google & Meta Ads",
      para: "We run digital marketing campaigns that deliver measurable results. From Google Ads to Meta campaigns, SEO to lead generation funnels — we connect your business to the people actively searching for what you offer.",
    },
    {
      num: "04",
      name: "Automate",
      tags: "WhatsApp Chatbots · Payment Integration · SMS Reminders · Simple CRM",
      para: "Save time and reduce manual work with smart automation. We build WhatsApp chatbots, integrate payment gateways, set up SMS reminder systems, and configure simple CRM tools — all tailored to how your business actually operates.",
    },
  ];
  const steps = ["Contact", "Discovery", "Proposal", "Build", "Launch", "Support"];

  return (
    <Page>
      <SectionHeader
        label="Capabilities"
        title="A practical digital partner from idea to operations."
      />

      <div className="border-t border-white/[0.06] mb-20">
        {capabilities.map(({ num, name, tags, para }, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="grid gap-6 md:grid-cols-[0.08fr_0.28fr_1fr] py-10 border-b border-white/[0.06] items-start group hover:bg-white/[0.02] transition-colors px-4 -mx-4 rounded-lg"
          >
            <span className="text-cyan-400 font-mono text-xs pt-1">{num}</span>
            <h3 className="text-2xl font-bold text-white">{name}</h3>
            <div className="space-y-3">
              <p className="text-cyan-400/80 text-sm leading-7">{tags}</p>
              <p className="text-gray-400 text-sm leading-7">{para}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <GlassCard className="p-8 md:p-10">
        <p className="text-cyan-400 font-mono text-[10px] uppercase tracking-[0.2em] mb-8">How we work</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <p className="text-cyan-400 font-mono text-xs mb-2">0{i + 1}</p>
              <p className="text-white font-bold">{step}</p>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </Page>
  );
}

/* ─── Work ─── */

function Work() {
  return (
    <Page>
      <SectionHeader
        label="Selected work"
        title="Real websites, doing real work today."
        subtitle="Each launch is built around the people who will actually use it."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allProjects.map(({ name, tag, text, image, url }, i) => (
          <motion.article
            key={name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
          >
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="group block overflow-hidden rounded-xl border border-white/10 hover:border-cyan-500/30 bg-white/[0.03] transition-all duration-300"
            >
              <div className="overflow-hidden">
                <ImageWithFallback
                  src={image}
                  alt={`${name} website screenshot`}
                  className="aspect-[1.65] w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-cyan-400 font-mono text-[10px] uppercase tracking-[0.15em] mb-2">{tag}</p>
                  <h3 className="text-white font-bold text-lg mb-2">{name}</h3>
                  <p className="text-gray-400 text-sm leading-6">{text}</p>
                </div>
                <ArrowUpRight className="text-cyan-400 shrink-0" size={20} />
              </div>
            </a>
          </motion.article>
        ))}
      </div>
    </Page>
  );
}

/* ─── About ─── */

function About() {
  const highlights = [
    { label: "Age", value: "29 years old" },
    { label: "Experience", value: "4+ years building" },
    { label: "Education", value: "2-yr Computer Science" },
    { label: "Based", value: "Dubai ↔ Tanzania" },
  ];

  return (
    <Page>
      <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-3 rounded-2xl border border-cyan-500/20" />
          <div className="absolute -inset-6 rounded-3xl bg-cyan-500/[0.05] blur-2xl" />
          <ImageWithFallback
            src={founder}
            alt="Abdulrazaq Juma, VutaLead founder"
            className="relative aspect-[0.82] w-full rounded-2xl object-cover object-top"
          />
        </motion.div>

        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:pt-6 space-y-8"
        >
          <div>
            <p className="text-cyan-400 font-mono text-[11px] tracking-[0.22em] uppercase mb-4">About VutaLead</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Built in Dubai.<br />Focused on Tanzania.
            </h1>
          </div>

          <div className="space-y-5">
            {[
              "Abdulrazaq Juma founded VutaLead to bring together real technical capability and a close understanding of the Tanzanian market — delivering international-standard digital work for businesses and institutions.",
              "From cargo logistics to school systems and hospital booking platforms, VutaLead builds the digital infrastructure that Tanzanian organizations run on.",
              "Every project is built with care — bilingual by default, mobile-first, and designed for the real people who will use it every day.",
            ].map((text, i) => (
              <div key={i} className="relative pl-6 border-l-2 border-cyan-500/30">
                <p className="text-gray-300 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            {highlights.map(({ label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:border-cyan-500/30 transition-all"
              >
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">{label}</p>
                <p className="text-white font-bold">{value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Page>
  );
}

/* ─── Contact ─── */

function Contact() {
  return (
    <Page>
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          label="Start a conversation"
          title="Let's start your project."
          subtitle="Send a message on WhatsApp and we'll reply quickly. No lengthy forms — just a real conversation."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          <motion.a
            href={wa}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col items-center gap-5 p-8 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/15 rounded-xl text-center transition-all group"
          >
            <div className="w-14 h-14 rounded-full bg-cyan-500/20 flex items-center justify-center">
              <WhatsAppIcon size={26} className="text-cyan-400" />
            </div>
            <div>
              <p className="text-white font-bold text-lg">WhatsApp</p>
              <p className="text-gray-400 text-sm mt-1">Fastest response — usually within hours</p>
              <p className="text-cyan-400 text-sm mt-1 font-semibold">{phone}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-cyan-400 text-sm font-semibold">
              Chat now <ArrowRight size={14} />
            </span>
          </motion.a>

          <motion.a
            href="https://instagram.com/vutalead"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col items-center gap-5 p-8 bg-white/5 border border-white/10 hover:border-cyan-500/30 rounded-xl text-center transition-all group"
          >
            <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
              <InstagramIcon size={26} className="text-gray-400 group-hover:text-cyan-400 transition-colors" />
            </div>
            <div>
              <p className="text-white font-bold text-lg">Instagram</p>
              <p className="text-gray-400 text-sm mt-1">Follow us @vutalead for updates and work</p>
            </div>
            <span className="inline-flex items-center gap-1 text-gray-400 text-sm group-hover:text-cyan-400 transition-colors">
              @vutalead <ArrowRight size={14} />
            </span>
          </motion.a>

          <motion.a
            href={emailHref}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="group flex flex-col items-center gap-5 p-8 bg-white/5 border border-white/10 hover:border-cyan-500/30 rounded-xl text-center transition-all"
          >
            <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
              <Mail size={26} className="text-gray-300" />
            </div>
            <div>
              <p className="text-white font-bold text-lg">Email</p>
              <p className="text-gray-400 text-sm mt-1">For briefs, quotes and documents</p>
            </div>
            <span className="inline-flex items-center gap-1 text-gray-400 text-sm group-hover:text-cyan-400 transition-colors">
              {email} <ArrowRight size={14} />
            </span>
          </motion.a>
        </div>
      </div>
    </Page>
  );
}

/* ─── Legal pages ─── */

const LAST_UPDATED = "Last updated: 03 Sept 2026";

function LegalPage({ title, intro, note, children }: { title: string; intro: string; note?: string; children: ReactNode }) {
  return (
    <Page>
      <div className="max-w-[780px] mx-auto text-left">
        <h1 className="text-white text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
        <p className="text-gray-500 text-sm mt-3">{LAST_UPDATED}</p>

        <div className="mt-8 rounded-xl border border-dashed border-cyan-500/40 bg-cyan-500/[0.04] p-5">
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
        <span className="text-cyan-400 mr-2">{n}.</span>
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
          <span className="text-cyan-400 select-none">—</span>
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
      className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4"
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
            <span className="text-cyan-400 select-none">—</span>
            <span>WhatsApp: <LegalA href={wa}>{phone}</LegalA></span>
          </li>
          <li className="flex gap-3">
            <span className="text-cyan-400 select-none">—</span>
            <span>Instagram: <LegalA href="https://instagram.com/vutalead">@vutalead</LegalA></span>
          </li>
          <li className="flex gap-3">
            <span className="text-cyan-400 select-none">—</span>
            <span>Email: <LegalA href={emailHref}>{email}</LegalA></span>
          </li>
          <li className="flex gap-3">
            <span className="text-cyan-400 select-none">—</span>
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
            <span className="text-cyan-400 select-none">—</span>
            <span>WhatsApp: <LegalA href={wa}>{phone}</LegalA></span>
          </li>
          <li className="flex gap-3">
            <span className="text-cyan-400 select-none">—</span>
            <span>Instagram: <LegalA href="https://instagram.com/vutalead">@vutalead</LegalA></span>
          </li>
          <li className="flex gap-3">
            <span className="text-cyan-400 select-none">—</span>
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
