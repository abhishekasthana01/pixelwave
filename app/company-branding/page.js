import Image from "next/image";
import Navebar from "@/components/navebar";
import Footer from "@/components/Footer";
import BrandingCards from "@/components/BrandingCards";
import ExpandableCards from "@/components/ExpandableCards";

export const metadata = {
  title: "Company Branding — PixelWave Solutions",
  description:
    "PixelWave builds brand identities that don't just look great — they build trust, command attention, and convert strangers into loyal customers.",
};

/* ── Stats ── */
const stats = [
  { value: "3x", label: "More Revenue for Consistent Brands" },
  { value: "7 sec", label: "To Make a First Impression" },
  { value: "80%", label: "Brand Recognition Boost via Color" },
];

/* ── Service Cards ── */
const services = [
  {
    title: "Logo & Visual Identity Design",
    desc: "Your logo is the face of your business — it needs to communicate trust, quality, and personality at a glance. We craft original, versatile logos paired with a complete visual identity system including color palettes, typography, and usage guidelines.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <circle cx="24" cy="24" r="18" stroke="#00AAFF" strokeWidth="2" />
        <path d="M16 32l8-20 8 20" stroke="#00AAFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 28h12" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Brand Strategy & Positioning",
    desc: "Great branding starts with strategy. We define your brand's mission, values, voice, and competitive positioning so every touchpoint — from your website to your business cards — tells a consistent, compelling story.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M24 6l4 8 9 1.3-6.5 6.3L32 31 24 26.5 16 31l1.5-9.4L11 15.3 20 14l4-8z" stroke="#00AAFF" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Brand Style Guides",
    desc: "Consistency builds recognition. We create comprehensive brand style guides that document every visual and verbal rule for your brand, ensuring your team and vendors always represent you correctly across every channel.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="8" y="6" width="32" height="36" rx="3" stroke="#00AAFF" strokeWidth="2" />
        <path d="M16 16h16M16 24h12M16 32h8" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Marketing Collateral Design",
    desc: "From business cards and brochures to social media templates and trade show materials, we design print and digital collateral that looks polished, professional, and unmistakably yours.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="6" y="10" width="24" height="28" rx="2" stroke="#00AAFF" strokeWidth="2" />
        <rect x="18" y="6" width="24" height="28" rx="2" stroke="#00AAFF" strokeWidth="2" opacity="0.4" />
        <path d="M12 26h12M12 32h8" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Social Media Branding",
    desc: "Your social presence is often the first impression you make. We create branded profile assets, cover images, post templates, and content systems that make your social channels look cohesive and credible.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="8" y="8" width="32" height="32" rx="8" stroke="#00AAFF" strokeWidth="2" />
        <circle cx="24" cy="24" r="8" stroke="#00AAFF" strokeWidth="2" />
        <circle cx="35" cy="13" r="2.5" fill="#00AAFF" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: "Brand Refresh & Rebranding",
    desc: "Outgrown your current look? We guide businesses through strategic rebrands — modernizing visuals while preserving brand equity — so you can evolve without losing the recognition you've built.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M38 24a14 14 0 01-14 14A14 14 0 0110 24" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 24a14 14 0 0114-14 14 14 0 0114 14" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
        <path d="M38 18v6h-6" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 30v-6h6" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

/* ── Brand Package Items ── */
const packageItems = [
  "Primary & secondary logo files (all formats)",
  "Brand color palette with RGB, CMYK, and Pantone",
  "Typography system with licensed font",
  "Business card & letterhead design",
  "Social media profile & cover templates",
  "Email signature design",
  "Brand style guide (PDF & digital)",
  "Presentation deck template",
];

/* ── Branding Stats ── */
const brandingStats = [
  {
    value: "64%",
    desc: "of consumers cite shared values as the main reason they have a relationship with a brand.",
  },
  {
    value: "23%",
    desc: "average revenue increase reported by businesses that present their brand consistently across all platforms.",
  },
  {
    value: "5–7",
    desc: "brand impressions needed before someone remembers your brand — make every one count.",
  },
];

/* ── Process Steps ── */
const processSteps = [
  {
    step: "01",
    title: "Discovery & Research",
    desc: "We start by understanding your business, your audience, your competitors, and your goals. Through in-depth discovery sessions, we uncover what makes your brand unique and what position you want to own in the market.",
  },
  {
    step: "02",
    title: "Strategy & Concept",
    desc: "Using our research, we develop a brand strategy that defines your positioning, messaging pillars, and visual direction. We present multiple creative concepts, each grounded in strategic rationale.",
  },
  {
    step: "03",
    title: "Design & Refinement",
    desc: "Once a direction is approved, we build out the full visual identity system. We work through structured revision rounds to refine every element until it's exactly right.",
  },
  {
    step: "04",
    title: "Delivery & Launch",
    desc: "We package and deliver all final brand assets in every format you need, along with a comprehensive style guide. We're available to support your team through rollout and beyond.",
  },
];

/* ── Industries (for ExpandableCards) ── */
const brandIndustries = [
  {
    title: "Restaurants & Food Service",
    desc: "Appetite-driven branding that makes your menu irresistible before the first bite.",
    bg: "linear-gradient(135deg, #2a1a0a 0%, #4a3020 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
        <path d="M6 1v3M10 1v3M14 1v3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Professional Services",
    desc: "Credibility-first identities for law firms, consultancies, and financial advisors.",
    bg: "linear-gradient(135deg, #0a1628 0%, #1a2f4e 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" strokeLinecap="round" />
        <path d="M12 12v2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Retail & E-Commerce",
    desc: "Conversion-optimized brand systems built for the shelf and the screen.",
    bg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <path d="M3 6h18M16 10a4 4 0 01-8 0" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Health & Wellness",
    desc: "Clean, trustworthy branding that communicates care, expertise, and vitality.",
    bg: "linear-gradient(135deg, #0a2028 0%, #134e5e 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
  },
  {
    title: "Technology & SaaS",
    desc: "Modern, scalable identities that communicate innovation without sacrificing clarity.",
    bg: "linear-gradient(135deg, #2a1a2e 0%, #3d1f47 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function CompanyBranding() {
  return (
    <>
      <Navebar />

      {/* ─── HERO ─── */}
      <section className="relative w-full h-[calc(100vh-48px)] min-h-[550px] flex items-center justify-center overflow-hidden bg-[#1a1f2e]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/card-branding.png"
            alt="Company branding"
            fill
            priority
            className="object-cover object-center opacity-40"
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[rgba(26,31,46,0.6)] via-[rgba(26,31,46,0.7)] to-[rgba(26,31,46,0.9)]" />
        <div className="relative z-[2] text-center text-white max-w-[820px] px-6 flex flex-col items-center gap-5">
          <h1 className="text-[clamp(30px,5vw,54px)] font-light leading-tight tracking-tight text-white">
            Your Brand Is Your Most Valuable Asset
          </h1>
          <p className="text-[clamp(15px,2vw,19px)] font-light leading-relaxed text-white/85 max-w-[640px]">
            PixelWave builds brand identities that don&apos;t just look great —
            they build trust, command attention, and convert strangers into
            loyal customers.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[#00AAFF] text-white text-[15px] font-medium no-underline hover:bg-[#0099ee] hover:-translate-y-0.5 transition-all rounded"
            >
              Learn More
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 border-[1.5px] border-white/60 text-white text-[15px] font-medium no-underline hover:bg-white/10 hover:-translate-y-0.5 transition-all rounded"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="bg-[#1a1f2e] py-16 px-6 md:px-12">
        <div className="max-w-[900px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-[clamp(36px,5vw,52px)] font-bold text-[#00AAFF] mb-1">
                {s.value}
              </p>
              <p className="text-[14px] text-white/70 font-medium">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── INTRO + SERVICE CARDS ─── */}
      <section id="services" className="bg-[#c8d8f0] py-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4 text-center">
            Everything Your Brand Needs to Stand Out
          </h2>
          <p className="text-lg leading-relaxed text-[#2a2f3e] text-center max-w-[750px] mx-auto mb-14">
            From the first spark of an idea to a fully deployed brand system, we
            handle every element of your visual and verbal identity with
            precision and purpose.
          </p>
          <BrandingCards services={services} />
        </div>
      </section>

      {/* ─── COMPLETE BRAND PACKAGE ─── */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4 text-center">
            A Complete Brand Package, Delivered
          </h2>
          <p className="text-lg leading-relaxed text-[#4a4f5e] text-center max-w-[750px] mx-auto mb-14">
            When we say complete, we mean it. Every branding engagement includes
            a full suite of assets designed to cover every touchpoint your
            customers will encounter — online and offline.
          </p>
          <div className="max-w-[800px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {packageItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 bg-[#f7f9fc] border border-[#e8ecf2] rounded-lg px-6 py-4 hover:border-[#00AAFF]/30 hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)] transition-all duration-300"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0"
                >
                  <circle cx="12" cy="12" r="12" fill="#00AAFF" opacity="0.12" />
                  <path
                    d="M8 12.5l2.5 2.5L16 9.5"
                    stroke="#00AAFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[14.5px] text-[#2a2f3e] font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY BRANDING MATTERS ─── */}
      <section className="bg-[#1a1f2e] py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-white mb-3 text-center">
            Why Branding Matters
          </h2>
          <p className="text-[16px] text-white/60 text-center mb-14">
            The numbers don&apos;t lie
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brandingStats.map((s) => (
              <div
                key={s.value}
                className="bg-white/5 border border-white/10 rounded-xl p-8 text-center hover:bg-white/[0.08] transition-colors duration-300"
              >
                <p className="text-[clamp(36px,5vw,52px)] font-bold text-[#00AAFF] mb-3">
                  {s.value}
                </p>
                <p className="text-[14px] leading-relaxed text-white/60">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OUR BRANDING PROCESS ─── */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4 text-center">
            Our Branding Process
          </h2>
          <p className="text-lg leading-relaxed text-[#4a4f5e] text-center max-w-[720px] mx-auto mb-14">
            A structured, collaborative process that keeps you informed and in
            control at every stage — from blank canvas to brand launch.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((p) => (
              <div
                key={p.step}
                className="relative bg-[#f7f9fc] border border-[#e8ecf2] rounded-xl p-7 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:border-[#00AAFF]/30 transition-all duration-300"
              >
                <span className="text-[48px] font-bold text-[#00AAFF] leading-none opacity-20 absolute top-4 right-5">
                  {p.step}
                </span>
                <div className="relative z-[1]">
                  <h3 className="text-[18px] font-semibold text-[#1a1f2e] mb-3 mt-8">
                    {p.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#5a5f6e]">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BRANDING FOR EVERY INDUSTRY ─── */}
      <section className="bg-[#c8d8f0] py-20 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4 text-center">
            Branding for Every Industry
          </h2>
          <p className="text-lg leading-relaxed text-[#2a2f3e] text-center max-w-[720px] mx-auto mb-14">
            We&apos;ve built brands for businesses across dozens of sectors.
            Every industry has its own visual language — we speak them all.
          </p>
          <ExpandableCards items={brandIndustries} />
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="bg-gradient-to-r from-[#00AAFF] to-[#0077cc] py-20 px-6 md:px-12">
        <div className="max-w-[700px] mx-auto text-center">
          <h2 className="text-[clamp(26px,4vw,38px)] font-semibold text-white mb-4">
            Ready to Build a Brand That Sells?
          </h2>
          <p className="text-[17px] leading-relaxed text-white/90 mb-6">
            Let&apos;s create a brand identity that turns heads, builds trust,
            and drives growth. Our team is ready to start your brand journey
            today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            <span className="text-white/80 text-[14px] flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              Free brand consultation
            </span>
            <span className="text-white/80 text-[14px] flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              Custom proposal within 48 hours
            </span>
            <span className="text-white/80 text-[14px] flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              Full ownership of all assets
            </span>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-9 py-4 bg-white text-[#1a1f2e] text-[15px] font-semibold no-underline rounded hover:bg-[#f0f0f0] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition-all"
          >
            Start Your Brand Project
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
