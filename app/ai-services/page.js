import Navebar from "@/components/navebar";
import Footer from "@/components/Footer";
import NeuralCards from "@/components/NeuralCards";
import ExpandableCards from "@/components/ExpandableCards";

/* ── AI Industries (for ExpandableCards) ── */
const aiIndustries = [
  {
    title: "E-Commerce",
    desc: "AI-powered product recommendations, dynamic pricing, and intelligent search that increases average order value and reduces cart abandonment.",
    bg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Healthcare",
    desc: "Intelligent intake forms, symptom checkers, and appointment scheduling bots that improve patient experience while reducing administrative burden.",
    bg: "linear-gradient(135deg, #0a2028 0%, #134e5e 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Real Estate",
    desc: "AI assistants that qualify prospects, answer property questions, schedule viewings, and keep leads warm around the clock.",
    bg: "linear-gradient(135deg, #2a1a0a 0%, #4a3020 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path d="M9 22V12h6v10" />
      </svg>
    ),
  },
  {
    title: "Finance",
    desc: "Machine learning models that analyze transaction patterns in real time to flag anomalies, assess credit risk, and prevent fraudulent activity.",
    bg: "linear-gradient(135deg, #0a1628 0%, #1a2f4e 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Hospitality",
    desc: "Concierge chatbots, automated check-in workflows, and personalized recommendation engines that elevate the guest experience at scale.",
    bg: "linear-gradient(135deg, #2a1a2e 0%, #3d1f47 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    title: "Manufacturing",
    desc: "AI models that analyze equipment sensor data to predict failures before they occur, reducing downtime and extending asset lifespan.",
    bg: "linear-gradient(135deg, #1a2a1a 0%, #2d4a2d 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94L6.23 20.71a2.83 2.83 0 01-4-4l7.24-7.24a6 6 0 017.94-7.94L14.7 6.3z" />
      </svg>
    ),
  },
];

export const metadata = {
  title: "AI Services — PixelWave Solutions",
  description:
    "PixelWave's AI solutions automate the mundane, illuminate the complex, and create personalized experiences that turn customers into advocates.",
};

/* ── Stats ── */
const stats = [
  { value: "40%", label: "Average Cost Reduction via Automation" },
  { value: "3x", label: "Faster Customer Response Times" },
  { value: "85%", label: "Improvement in Lead Conversion" },
];

/* ── Process Steps ── */
const processSteps = [
  {
    step: "01",
    title: "Business Audit",
    desc: "We map your current workflows, identify automation opportunities, and quantify the potential ROI of AI implementation in your specific context.",
  },
  {
    step: "02",
    title: "Data Assessment",
    desc: "AI is only as good as the data it learns from. We audit your data infrastructure and design a strategy to collect, clean, and structure the inputs your models need.",
  },
  {
    step: "03",
    title: "Build & Train",
    desc: "Our AI engineers build and train models using your data, iterating rapidly with your team's feedback until performance meets your business benchmarks.",
  },
  {
    step: "04",
    title: "Deploy & Optimize",
    desc: "We deploy your solution with full monitoring, provide team training, and continuously optimize model performance as new data flows in.",
  },
];

/* ── Why Choose PixelWave ── */
const whyChoose = [
  "Business-first approach — we start with outcomes, not technology",
  "Transparent pricing with clear ROI projections upfront",
  "No black-box solutions — we explain how every model works",
  "Ongoing model monitoring and performance optimization",
  "Full team training and change management support included",
];

export default function AIServices() {
  return (
    <>
      <Navebar />

      {/* ─── HERO ─── */}
      <section className="relative w-full h-[calc(100vh-48px)] min-h-[550px] flex items-center justify-center overflow-hidden bg-[#1a1f2e]">
        {/* Subtle gradient background instead of image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: `
              radial-gradient(ellipse 70% 50% at 30% 50%, rgba(0,170,255,0.08) 0%, transparent 60%),
              radial-gradient(ellipse 60% 40% at 70% 60%, rgba(0,170,255,0.05) 0%, transparent 60%)
            `,
          }}
        />
        {/* Grid / cube-box overlay */}
        <div
          className="absolute inset-0 z-[1] opacity-[0.06]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[rgba(26,31,46,0.3)] via-[rgba(26,31,46,0.5)] to-[rgba(26,31,46,0.8)]" />
        <div className="relative z-[3] text-center text-white max-w-[820px] px-6 flex flex-col items-center gap-5">
          <h1 className="text-[clamp(30px,5vw,54px)] font-light leading-tight tracking-tight text-white">
            Intelligence Solutions For Your Business
          </h1>
          <p className="text-[clamp(15px,2vw,19px)] font-light leading-relaxed text-white/85 max-w-[640px]">
            PixelWave&apos;s AI solutions automate the mundane, illuminate the
            complex, and create personalized experiences that turn customers
            into advocates.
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

      {/* ─── INTRO + AI SOLUTIONS (Neural Cards) ─── */}
      <section id="solutions" className="bg-[#c8d8f0] py-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4 text-center">
            AI Solutions Built for Real Business Impact
          </h2>
          <p className="text-lg leading-relaxed text-[#2a2f3e] text-center max-w-[750px] mx-auto mb-14">
            We don&apos;t implement AI for the sake of it. Every solution we
            build is tied to a specific business outcome — whether that&apos;s
            reducing costs, increasing revenue, or improving customer
            satisfaction.
          </p>
          <NeuralCards />
        </div>
      </section>

      {/* ─── AI ACROSS EVERY INDUSTRY ─── */}
      <section className="bg-[#c8d8f0] py-20 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4 text-center">
            AI Across Every Industry
          </h2>
          <p className="text-lg leading-relaxed text-[#2a2f3e] text-center max-w-[720px] mx-auto mb-14">
            From retail to healthcare, finance to manufacturing — AI is
            transforming how businesses operate. Here&apos;s how we&apos;re
            helping companies in your sector.
          </p>
          <ExpandableCards items={aiIndustries} />
        </div>
      </section>

      {/* ─── IMPLEMENTATION APPROACH ─── */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4 text-center">
            Our AI Implementation Approach
          </h2>
          <p className="text-lg leading-relaxed text-[#4a4f5e] text-center max-w-[720px] mx-auto mb-14">
            We follow a rigorous, business-first methodology that ensures every
            AI solution delivers measurable ROI from day one.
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

      {/* ─── WHY CHOOSE PIXELWAVE ─── */}
      <section className="bg-[#c8d8f0] py-20 px-6 md:px-12">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,38px)] font-light text-[#1a1f2e] mb-4 text-center">
            Why Choose PixelWave for AI?
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#2a2f3e] text-center mb-12">
            The AI landscape is crowded with hype and empty promises. PixelWave
            cuts through the noise to deliver practical, proven AI solutions
            that solve real business problems. We&apos;re not here to impress
            you with jargon — we&apos;re here to help you grow.
          </p>
          <div className="max-w-[640px] mx-auto">
            {whyChoose.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 py-3.5 border-b border-[#b8c8e0] last:border-b-0"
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
            Ready to Put AI to Work?
          </h2>
          <p className="text-[17px] leading-relaxed text-white/90 mb-6">
            Let&apos;s identify the highest-impact AI opportunities in your
            business. Our team is ready to conduct a free audit and build a
            custom roadmap for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            <span className="text-white/80 text-[14px] flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              Free business audit
            </span>
            <span className="text-white/80 text-[14px] flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              Custom AI roadmap within 48 hours
            </span>
            <span className="text-white/80 text-[14px] flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              No commitment required
            </span>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-9 py-4 bg-white text-[#1a1f2e] text-[15px] font-semibold no-underline rounded hover:bg-[#f0f0f0] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition-all"
          >
            Get Your Free AI Audit
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
