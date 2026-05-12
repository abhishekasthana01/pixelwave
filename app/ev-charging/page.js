import Image from "next/image";
import Navebar from "@/components/navebar";
import Footer from "@/components/Footer";
import ExpandableCards from "@/components/ExpandableCards";

export const metadata = {
  title: "EV Charging Solutions — PixelWave Solutions",
  description:
    "PixelWave's turnkey EV charging solutions help property owners attract EV drivers, generate new revenue, and future-proof their locations with smart, scalable infrastructure.",
};

/* ── Stats ── */
const stats = [
  { value: "300%", label: "EV Adoption Growth Since 2020" },
  { value: "24/7", label: "Remote Monitoring & Support" },
  { value: "100%", label: "Turnkey Installation & Management" },
];

/* ── Feature Cards ── */
const features = [
  {
    title: "Level 2 & DC Fast Charging",
    desc: "We deploy the right charger for your location — Level 2 for workplaces and hotels where vehicles park for hours, or DC Fast Chargers for retail and highway stops where drivers need a quick top-up in minutes.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M28 6l-8 18h10l-8 18" stroke="#00AAFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="10" y="14" width="28" height="22" rx="4" stroke="#00AAFF" strokeWidth="2" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Smart Charging Management",
    desc: "Our cloud-based platform gives you real-time visibility into charger status, energy consumption, session data, and revenue — accessible from any device, anywhere in the world.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="6" y="6" width="36" height="28" rx="3" stroke="#00AAFF" strokeWidth="2" />
        <path d="M18 42h12M24 34v8" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" />
        <circle cx="24" cy="20" r="6" stroke="#00AAFF" strokeWidth="2" />
        <path d="M24 14v6l4 2" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Revenue Generation & Billing",
    desc: "Turn your parking spots into profit centers. Set your own pricing, accept contactless payments, and collect revenue automatically. Our platform handles billing, receipts, and reporting.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <circle cx="24" cy="24" r="16" stroke="#00AAFF" strokeWidth="2" />
        <path d="M24 14v20M18 20h9a3 3 0 010 6h-9M18 26h10a3 3 0 010 6H18" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Energy Management & Load Balancing",
    desc: "Intelligent load management distributes power across chargers to prevent grid overload. Our system optimizes charging schedules based on demand, reducing your energy costs without impacting the driver experience.",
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
    title: "OCPP-Compliant Hardware",
    desc: "All our chargers are built on open standards (OCPP) — no vendor lock-in. Swap networks, upgrade software, or integrate with third-party platforms without replacing your hardware investment.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="8" y="8" width="14" height="14" rx="3" stroke="#00AAFF" strokeWidth="2" />
        <rect x="26" y="8" width="14" height="14" rx="3" stroke="#00AAFF" strokeWidth="2" />
        <rect x="8" y="26" width="14" height="14" rx="3" stroke="#00AAFF" strokeWidth="2" />
        <rect x="26" y="26" width="14" height="14" rx="3" stroke="#00AAFF" strokeWidth="2" />
        <path d="M22 15h4M22 33h4M15 22v4M33 22v4" stroke="#00AAFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: "Incentive & Grant Assistance",
    desc: "Federal and state incentives can cover up to 80% of your installation costs. We handle the research, applications, and paperwork so you can maximize your savings and minimize your investment.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M24 4l16 8v12c0 10-8 18-16 20C16 42 8 34 8 24V12l16-8z" stroke="#00AAFF" strokeWidth="2" />
        <path d="M16 24l5 5 10-10" stroke="#00AAFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

/* ── Process Steps ── */
const processSteps = [
  {
    step: "01",
    title: "Site Evaluation",
    desc: "We assess your property's electrical infrastructure, parking layout, traffic patterns, and EV demand to design the ideal charging setup.",
  },
  {
    step: "02",
    title: "Custom Design & Permitting",
    desc: "Our engineers design a tailored installation plan and handle all permits, utility coordination, and compliance requirements on your behalf.",
  },
  {
    step: "03",
    title: "Professional Installation",
    desc: "Licensed electricians install your chargers with minimal disruption. We manage every detail from electrical panel upgrades to signage and striping.",
  },
  {
    step: "04",
    title: "Launch & Ongoing Management",
    desc: "We activate your stations, configure pricing and access controls, and provide ongoing monitoring, maintenance, and 24/7 driver support.",
  },
];

/* ── Industries (for ExpandableCards) ── */
const evLocations = [
  {
    title: "Office Buildings & Workplaces",
    desc: "Attract top talent and meet sustainability mandates by offering workplace charging as a premium employee benefit.",
    bg: "linear-gradient(135deg, #0a1628 0%, #1a2f4e 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M9 22V12h6v10M9 6h.01M15 6h.01M9 10h.01M15 10h.01" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Hotels & Hospitality",
    desc: "EV-ready hotels rank higher in booking searches. Give guests a reason to choose your property — and stay longer.",
    bg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M3 21h18M3 7v14M21 7v14M6 7V4a1 1 0 011-1h10a1 1 0 011 1v3" strokeLinecap="round" />
        <rect x="8" y="10" width="8" height="5" rx="1" />
        <path d="M10 21v-4h4v4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Retail & Shopping Centers",
    desc: "EV drivers spend 50% more time — and money — at locations with charging. Turn dwell time into revenue.",
    bg: "linear-gradient(135deg, #2a1a0a 0%, #4a3020 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <path d="M3 6h18M16 10a4 4 0 01-8 0" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Multifamily & Residential",
    desc: "Residents increasingly expect EV charging. Future-proof your property value and attract eco-conscious tenants.",
    bg: "linear-gradient(135deg, #1a2a1a 0%, #2d4a2d 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path d="M9 22V12h6v10" />
      </svg>
    ),
  },
  {
    title: "Fleets & Logistics",
    desc: "Electrify your fleet with depot charging solutions that minimize downtime and maximize operational savings.",
    bg: "linear-gradient(135deg, #0a2028 0%, #134e5e 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Municipalities & Public Spaces",
    desc: "Support your community's EV transition with publicly accessible charging stations in parks, garages, and civic centers.",
    bg: "linear-gradient(135deg, #2a1a2e 0%, #3d1f47 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
  },
];

/* ── Why Choose ── */
const whyChoose = [
  "End-to-end service — from site assessment to ongoing management",
  "No upfront cost options with revenue-sharing models",
  "Open-standard hardware — no vendor lock-in",
  "Federal and state incentive assistance included",
  "24/7 driver support and remote maintenance",
  "Scalable infrastructure that grows with EV adoption",
];

export default function EVCharging() {
  return (
    <>
      <Navebar />

      {/* ─── HERO ─── */}
      <section className="relative w-full h-[calc(100vh-48px)] min-h-[550px] flex items-center justify-center overflow-hidden bg-[#1a1f2e]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/card-ev.png"
            alt="EV charging station"
            fill
            priority
            className="object-cover object-center opacity-40"
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[rgba(26,31,46,0.6)] via-[rgba(26,31,46,0.7)] to-[rgba(26,31,46,0.9)]" />
        <div className="relative z-[2] text-center text-white max-w-[820px] px-6 flex flex-col items-center gap-5">
          <h1 className="text-[clamp(30px,5vw,54px)] font-light leading-tight tracking-tight text-white">
            Power the Future. Profit from It Today.
          </h1>
          <p className="text-[clamp(15px,2vw,19px)] font-light leading-relaxed text-white/85 max-w-[640px]">
            PixelWave&apos;s turnkey EV charging solutions help property owners
            attract EV drivers, generate new revenue, and future-proof their
            locations with smart, scalable infrastructure.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
            <a
              href="#solutions"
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

      {/* ─── INTRO + FEATURE CARDS ─── */}
      <section id="solutions" className="bg-[#c8d8f0] py-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4 text-center">
            Smart Charging Infrastructure, Fully Managed
          </h2>
          <p className="text-lg leading-relaxed text-[#2a2f3e] text-center max-w-[750px] mx-auto mb-14">
            From hardware selection to ongoing maintenance, we handle every
            aspect of your EV charging deployment so you can focus on running
            your business.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <div
                key={f.title}
                className="group bg-white rounded-2xl overflow-hidden border border-[#e8ecf2] p-8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:border-[#00AAFF]/30 transition-all duration-300 flex flex-col"
              >
                <div className="w-14 h-14 bg-[#00AAFF]/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#00AAFF]/[0.18] transition-colors">
                  {f.icon}
                </div>
                <h3 className="text-[18px] font-bold text-[#1a1f2e] mb-3 leading-snug">
                  {f.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-[#5a5f6e] flex-1">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PERFECT FOR EVERY LOCATION ─── */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4 text-center">
            EV Charging for Every Location
          </h2>
          <p className="text-lg leading-relaxed text-[#4a4f5e] text-center max-w-[720px] mx-auto mb-14">
            Whether you manage a corporate campus, retail center, or
            residential complex — EV charging adds value, attracts visitors,
            and opens new revenue streams.
          </p>
          <ExpandableCards items={evLocations} />
        </div>
      </section>

      {/* ─── GETTING STARTED PROCESS ─── */}
      <section className="bg-[#1a1f2e] py-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-white mb-4 text-center">
            From Assessment to Activation
          </h2>
          <p className="text-[16px] leading-relaxed text-white/70 text-center max-w-[700px] mx-auto mb-14">
            We handle every step of your EV charging journey — from the first
            site visit to the day your chargers go live and beyond.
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

      {/* ─── WHY CHOOSE PIXELWAVE ─── */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,38px)] font-light text-[#1a1f2e] mb-4 text-center">
            Why Choose PixelWave for EV Charging?
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#4a4f5e] text-center mb-12">
            The EV charging market is growing fast, but choosing the wrong
            partner can mean stranded hardware and lost investment. PixelWave
            delivers reliable, future-proof solutions backed by real support —
            not just a box on a wall.
          </p>
          <div className="max-w-[640px] mx-auto">
            {whyChoose.map((point) => (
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
            Ready to Electrify Your Property?
          </h2>
          <p className="text-[17px] leading-relaxed text-white/90 mb-6">
            Let&apos;s design the perfect EV charging solution for your
            location. Our team is ready to conduct a free site evaluation and
            build a custom proposal.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            <span className="text-white/80 text-[14px] flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              Free site evaluation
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
            Get Your Free Site Evaluation
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
