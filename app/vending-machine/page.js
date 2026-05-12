import Image from "next/image";
import Navebar from "@/components/navebar";
import Footer from "@/components/Footer";
import ExpandableCards from "@/components/ExpandableCards";

export const metadata = {
  title: "Vending Machine Services — PixelWave Solutions",
  description:
    "PixelWave's intelligent vending solutions transform any location into a 24/7 revenue stream — fully managed, data-driven, and built for the modern consumer.",
};

/* ── Machine Lineup Tabs ── */
const machines = [
  "Standard",
  "Energy Charging",
  "Smart",
  "Micro-Markets",
  "Energy Pouch",
  "Protein",
  "Game Card",
  "Nicotine",
];

/* ── Stats ── */
const stats = [
  { value: "24/7", label: "Automated Revenue Generation" },
  { value: "0%", label: "Downtime with Remote Support" },
  { value: "100%", label: "Cashless Payment Ready" },
];

/* ── Feature Cards ── */
const features = [
  {
    title: "Cashless & Contactless Payments",
    desc: "Accept credit cards, debit cards, Apple Pay, Google Pay, and more. Our machines are equipped with the latest payment technology to meet the expectations of today's cashless consumers.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="4" y="12" width="40" height="26" rx="4" stroke="#00AAFF" strokeWidth="2.5" />
        <rect x="4" y="18" width="40" height="6" fill="#00AAFF" opacity="0.15" />
        <circle cx="36" cy="32" r="3" stroke="#00AAFF" strokeWidth="2" />
        <circle cx="30" cy="32" r="3" stroke="#00AAFF" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Remote Monitoring & Management",
    desc: "Track sales, monitor inventory levels, and receive low-stock alerts in real time from anywhere in the world. Our cloud-based management platform gives you complete visibility and control.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="6" y="6" width="36" height="28" rx="3" stroke="#00AAFF" strokeWidth="2.5" />
        <path d="M18 42h12M24 34v8" stroke="#00AAFF" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="20" r="6" stroke="#00AAFF" strokeWidth="2" />
        <path d="M24 14v6l4 2" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Sales Analytics & Reporting",
    desc: "Make smarter stocking decisions with detailed sales reports, peak-hour analytics, and product performance data. Know exactly what's selling, when, and where.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M8 40V20" stroke="#00AAFF" strokeWidth="4" strokeLinecap="round" />
        <path d="M18 40V14" stroke="#00AAFF" strokeWidth="4" strokeLinecap="round" />
        <path d="M28 40V24" stroke="#00AAFF" strokeWidth="4" strokeLinecap="round" />
        <path d="M38 40V8" stroke="#00AAFF" strokeWidth="4" strokeLinecap="round" />
        <path d="M6 10l10 6 10-8 10 4" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      </svg>
    ),
  },
  {
    title: "Automated Restocking Alerts",
    desc: "Never lose a sale to an empty machine. Our intelligent system sends automated alerts when inventory drops below your set thresholds, so you can restock before customers notice.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M24 4v8" stroke="#00AAFF" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M12 16a12 12 0 0124 0v10l4 6H8l4-6V16z" stroke="#00AAFF" strokeWidth="2.5" />
        <path d="M20 36a4 4 0 008 0" stroke="#00AAFF" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Strategic Location Placement",
    desc: "Location is everything in vending. Our team analyzes foot traffic patterns and demographic data to identify the highest-revenue placement opportunities for your machines.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M24 4C16.268 4 10 10.268 10 18c0 10 14 26 14 26s14-16 14-26c0-7.732-6.268-14-14-14z" stroke="#00AAFF" strokeWidth="2.5" />
        <circle cx="24" cy="18" r="5" stroke="#00AAFF" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    title: "Custom Product Curation",
    desc: "From healthy snacks and beverages to electronics and personal care items, we help you curate the perfect product mix for your specific location and target audience.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="8" y="8" width="14" height="14" rx="3" stroke="#00AAFF" strokeWidth="2.5" />
        <rect x="26" y="8" width="14" height="14" rx="3" stroke="#00AAFF" strokeWidth="2.5" />
        <rect x="8" y="26" width="14" height="14" rx="3" stroke="#00AAFF" strokeWidth="2.5" />
        <rect x="26" y="26" width="14" height="14" rx="3" stroke="#00AAFF" strokeWidth="2.5" />
      </svg>
    ),
  },
];

/* ── Locations ── */
const locations = [
  {
    title: "Office Buildings",
    desc: "Keep your workforce fueled and productive with convenient access to snacks, beverages, and essentials throughout the workday.",
  },
  {
    title: "Gyms & Fitness Centers",
    desc: "Capitalize on post-workout nutrition needs with protein bars, sports drinks, and supplements available 24/7.",
  },
  {
    title: "Hotels & Hospitality",
    desc: "Enhance the guest experience with premium vending options available around the clock in lobbies, hallways, and pool areas.",
  },
  {
    title: "Schools & Universities",
    desc: "Provide students and staff with healthy, affordable options while generating passive revenue for your institution.",
  },
  {
    title: "Healthcare Facilities",
    desc: "Serve patients, visitors, and staff with nutritious options and essential items in waiting rooms and break areas.",
  },
  {
    title: "Retail & Shopping Centers",
    desc: "Capture impulse purchases and extend your revenue hours with strategically placed machines in high-traffic areas.",
  },
];

/* ── Process Steps ── */
const processSteps = [
  {
    step: "01",
    title: "Site Assessment",
    desc: "We evaluate your location's foot traffic, demographics, and space to recommend the ideal machine type and product mix.",
  },
  {
    step: "02",
    title: "Custom Setup",
    desc: "We configure your machine with your branding, preferred products, and payment systems — ready to generate revenue from day one.",
  },
  {
    step: "03",
    title: "Professional Installation",
    desc: "Our team handles delivery, installation, and setup with minimal disruption to your operations.",
  },
  {
    step: "04",
    title: "Ongoing Management",
    desc: "We monitor performance, restock on schedule, and handle all maintenance so your machine always runs at peak capacity.",
  },
];

/* ── Why Partner ── */
const whyPartner = [
  "No upfront machine costs — flexible partnership models available",
  "Full-service management including restocking and maintenance",
  "Real-time data dashboard accessible from any device",
  "Custom branding to align with your location's aesthetic",
  "Dedicated account manager for ongoing support",
];

export default function VendingMachine() {
  return (
    <>
      <Navebar />

      {/* ─── HERO ─── */}
      <section className="relative w-full h-[calc(100vh-48px)] min-h-[550px] flex items-center justify-center overflow-hidden bg-[#1a1f2e]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/card-vending.png"
            alt="Smart vending machine"
            fill
            priority
            className="object-cover object-center opacity-40"
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[rgba(26,31,46,0.6)] via-[rgba(26,31,46,0.7)] to-[rgba(26,31,46,0.9)]" />
        <div className="relative z-[2] text-center text-white max-w-[820px] px-6 flex flex-col items-center gap-5">
          <h1 className="text-[clamp(30px,5vw,54px)] font-light leading-tight tracking-tight text-white">
            Smart Vending. Passive Revenue. Zero Hassle.
          </h1>
          <p className="text-[clamp(15px,2vw,19px)] font-light leading-relaxed text-white/85 max-w-[640px]">
            PixelWave&apos;s intelligent vending solutions transform any location
            into a 24/7 revenue stream — fully managed, data-driven, and built
            for the modern consumer.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
            <a
              href="#lineup"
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

      {/* ─── MACHINE LINEUP ─── */}
      <section id="lineup" className="bg-[#c8d8f0] py-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto text-center">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4">
            Our Vending Machine Lineup
          </h2>
          <p className="text-lg leading-relaxed text-[#2a2f3e] max-w-[700px] mx-auto mb-10">
            From classic snack dispensers to AI-powered smart units, we have the
            right machine for every location, audience, and revenue goal.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {machines.map((m) => (
              <span
                key={m}
                className="px-5 py-2.5 bg-white rounded-full text-[14px] font-medium text-[#1a1f2e] shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:bg-[#00AAFF] hover:text-white cursor-pointer transition-colors"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED MACHINE ─── */}
      <section className="bg-[#c8d8f0] pb-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <div className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.08)] grid grid-cols-1 lg:grid-cols-2">
            {/* Image side */}
            <div className="relative min-h-[350px] lg:min-h-[450px]">
              <Image
                src="/card-vending.png"
                alt="Standard Vending Machine"
                fill
                className="object-cover"
              />
              <div className="absolute top-6 left-6 bg-[#00AAFF] text-white text-[12px] font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
                The Reliable Revenue Workhorse
              </div>
            </div>
            {/* Content side */}
            <div className="p-10 lg:p-14 flex flex-col justify-center">
              <h3 className="text-[28px] font-bold text-[#1a1f2e] mb-4">
                Standard Vending Machine
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#4a4f5e] mb-8">
                Our classic vending machines are built for high-volume locations
                and trusted by businesses worldwide. Stocked with snacks,
                beverages, and everyday essentials, they offer a proven,
                low-maintenance revenue stream that works around the clock.
              </p>
              <h4 className="text-[13px] font-semibold text-[#8a8f9e] uppercase tracking-widest mb-4">
                Key Features
              </h4>
              <ul className="flex flex-col gap-3 mb-8">
                {[
                  "Accepts cash, card, and contactless payments",
                  "Holds 200–500+ product slots",
                  "Ideal for offices, schools, and public spaces",
                  "Remote inventory monitoring included",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-[14px] text-[#2a2f3e]"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="shrink-0 mt-0.5"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="12"
                        fill="#00AAFF"
                        opacity="0.12"
                      />
                      <path
                        d="M8 12.5l2.5 2.5L16 9.5"
                        stroke="#00AAFF"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="inline-flex items-center justify-center w-fit px-7 py-3 bg-[#1a1f2e] text-white text-[14px] font-medium no-underline rounded hover:bg-[#2a2f3e] transition-colors"
              >
                Get a Quote
              </a>
            </div>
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
              <p className="text-[14px] text-white/70 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── TECHNOLOGY CARDS ─── */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4 text-center">
            Technology That Works for You
          </h2>
          <p className="text-lg leading-relaxed text-[#4a4f5e] text-center max-w-[750px] mx-auto mb-14">
            Our vending machines aren&apos;t just dispensers — they&apos;re
            intelligent retail units powered by cloud technology, real-time data,
            and seamless payment systems.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <div
                key={f.title}
                className="group bg-[#f7f9fc] border border-[#e8ecf2] rounded-xl p-8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:border-[#00AAFF]/30 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-[#00AAFF]/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#00AAFF]/20 transition-colors">
                  {f.icon}
                </div>
                <h3 className="text-[18px] font-bold text-[#1a1f2e] mb-3">
                  {f.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-[#5a5f6e]">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PERFECT FOR ANY LOCATION ─── */}
      <section className="bg-[#c8d8f0] py-20 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4 text-center">
            Perfect for Any Location
          </h2>
          <p className="text-lg leading-relaxed text-[#2a2f3e] text-center max-w-[700px] mx-auto mb-14">
            Whether you manage a single office building or a portfolio of
            properties, PixelWave&apos;s vending solutions scale to meet your
            needs.
          </p>
          <ExpandableCards />
        </div>
      </section>

      {/* ─── GETTING STARTED PROCESS ─── */}
      <section className="bg-[#1a1f2e] py-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-white mb-4 text-center">
            Getting Started is Simple
          </h2>
          <p className="text-[16px] leading-relaxed text-white/70 text-center max-w-[700px] mx-auto mb-14">
            We handle everything from site assessment to installation and
            ongoing management, so you can focus on your core business.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((p) => (
              <div
                key={p.step}
                className="relative bg-white/5 border border-white/10 rounded-xl p-7 hover:bg-white/10 transition-colors duration-300"
              >
                <span className="text-[48px] font-bold text-[#00AAFF] leading-none opacity-30 absolute top-4 right-5">
                  {p.step}
                </span>
                <div className="relative z-[1]">
                  <h3 className="text-[18px] font-semibold text-white mb-3 mt-8">
                    {p.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-white/65">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY PARTNER ─── */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,38px)] font-light text-[#1a1f2e] mb-4 text-center">
            Why Partner with PixelWave for Vending?
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#4a4f5e] text-center mb-12">
            We&apos;re not just a vending company — we&apos;re a
            technology-driven solutions provider that happens to specialize in
            smart vending. Our approach combines the reliability of proven
            hardware with the intelligence of modern software.
          </p>
          <div className="max-w-[640px] mx-auto">
            {whyPartner.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 py-3.5 border-b border-[#eef1f6] last:border-b-0"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0 mt-0.5"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="12"
                    fill="#00AAFF"
                    opacity="0.12"
                  />
                  <path
                    d="M8 12.5l2.5 2.5L16 9.5"
                    stroke="#00AAFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[15px] text-[#2a2f3e]">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="bg-gradient-to-r from-[#00AAFF] to-[#0077cc] py-20 px-6 md:px-12">
        <div className="max-w-[700px] mx-auto text-center">
          <h2 className="text-[clamp(26px,4vw,38px)] font-semibold text-white mb-4">
            Ready to Add a Revenue Stream?
          </h2>
          <p className="text-[17px] leading-relaxed text-white/90 mb-6">
            Let&apos;s find the perfect vending solution for your location. Our
            team is ready to conduct a free site assessment and build a custom
            proposal for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            <span className="text-white/80 text-[14px] flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              Free site assessment
            </span>
            <span className="text-white/80 text-[14px] flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              Custom proposal within 48 hours
            </span>
            <span className="text-white/80 text-[14px] flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              No long-term contracts
            </span>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-9 py-4 bg-white text-[#1a1f2e] text-[15px] font-semibold no-underline rounded hover:bg-[#f0f0f0] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition-all"
          >
            Get Your Free Assessment
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
