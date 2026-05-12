import Image from "next/image";
import Navebar from "@/components/navebar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Web Solutions — PixelWave Solutions",
  description:
    "From concept to launch, we build high-performance websites that attract visitors, build trust, and convert browsers into buyers.",
};

const services = [
  {
    image: "/ws-custom-design.png",
    title: "Custom Website Design",
    desc: "Every pixel is intentional. We design websites that reflect your brand's personality — from color palette and typography to layout and micro-interactions — ensuring a memorable first impression that keeps visitors engaged.",
  },
  {
    image: "/ws-mobile-first.png",
    title: "Mobile-First Development",
    desc: "Over 60% of web traffic comes from mobile devices. We build every site mobile-first, ensuring flawless performance and stunning visuals across all screen sizes, from smartphones to ultra-wide monitors.",
  },
  {
    image: "/ws-performance.png",
    title: "Lightning-Fast Performance",
    desc: "A one-second delay in page load can cost you 7% in conversions. We optimize every asset, leverage modern caching strategies, and deploy on high-performance infrastructure so your site loads in a flash.",
  },
  {
    image: "/ws-seo.png",
    title: "SEO-Ready Architecture",
    desc: "Beautiful design means nothing if no one can find you. We build with SEO best practices baked in — semantic HTML, optimized metadata, structured data, and clean URL structures that search engines love.",
  },
  {
    image: "/ws-ecommerce.png",
    title: "E-Commerce Solutions",
    desc: "Ready to sell online? We build powerful e-commerce experiences with seamless checkout flows, secure payment processing, inventory management, and conversion-optimized product pages.",
  },
  {
    image: "/ws-security.png",
    title: "Security & Maintenance",
    desc: "Your website is a living asset that needs ongoing care. We provide SSL certificates, regular security audits, software updates, and proactive monitoring to keep your site safe and running smoothly 24/7.",
  },
];

const stats = [
  { value: "10+", label: "Websites Launched" },
  { value: "99.97%", label: "Uptime Guaranteed" },
  { value: "5x", label: "Average Traffic Increase" },
  { value: "256-Bit", label: "SSL Security Built-In" },
];

const process = [
  {
    step: "01",
    title: "Discovery & Strategy",
    desc: "We start by understanding your business goals, target audience, and competitive landscape to build a strategic foundation for your website.",
  },
  {
    step: "02",
    title: "Design & Prototyping",
    desc: "Our designers create wireframes and high-fidelity mockups for your review, iterating until every detail is exactly right before a single line of code is written.",
  },
  {
    step: "03",
    title: "Development & Testing",
    desc: "Our developers bring the design to life with clean, maintainable code. We rigorously test across devices and browsers to ensure a flawless experience.",
  },
  {
    step: "04",
    title: "Launch & Growth",
    desc: "We handle the technical launch, then monitor performance and provide ongoing support to ensure your website continues to deliver results long after go-live.",
  },
];

const whyChoosePoints = [
  "Dedicated project manager from kickoff to launch",
  "Transparent pricing with no hidden fees",
  "Ongoing support and maintenance packages available",
  "Proven track record across multiple industries",
  "100% custom — no cookie-cutter templates",
];

export default function WebSolutions() {
  return (
    <>
      <Navebar />

      {/* ─── HERO SECTION ─── */}
      <section className="relative w-full h-[calc(100vh-48px)] min-h-[550px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/ws-hero.png"
            alt="Modern web development workspace"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[rgba(0,10,30,0.4)] via-[rgba(0,10,30,0.5)] to-[rgba(0,10,30,0.7)]" />
        <div className="relative z-[2] text-center text-white max-w-[820px] px-6 flex flex-col items-center gap-5">
          <h1 className="text-[clamp(32px,5vw,56px)] font-light leading-tight tracking-tight text-white">
            Websites That Work as Hard as You Do
          </h1>
          <p className="text-[clamp(15px,2vw,19px)] font-light leading-relaxed text-white/90 max-w-[640px]">
            From concept to launch, we build high-performance websites that
            attract visitors, build trust, and convert browsers into buyers.
          </p>
          <a
            href="#quote"
            className="mt-3 inline-flex items-center justify-center px-8 py-3.5 bg-white text-[#1a1f2e] text-[15px] font-medium no-underline hover:bg-[#f0f0f0] hover:-translate-y-0.5 transition-all rounded"
          >
            Get a Free Quote
          </a>
        </div>
      </section>

      {/* ─── INTRO SECTION ─── */}
      <section className="bg-[#c8d8f0] py-20 px-6 md:px-12">
        <div className="max-w-[800px] mx-auto text-center">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-5">
            Everything Your Website Needs to Succeed
          </h2>
          <p className="text-lg leading-relaxed text-[#2a2f3e]">
            We don&apos;t just build websites — we build digital growth engines.
            Every service we offer is designed to maximize your online impact and
            return on investment.
          </p>
        </div>
      </section>

      {/* ─── SERVICE CARDS GRID ─── */}
      <section className="bg-[#c8d8f0] px-6 md:px-12 pb-20">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className="group bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col border-t-[3px] border-t-[#00AAFF]"
            >
              <div className="relative w-full h-[260px] overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-[22px] font-bold text-[#1a1f2e] mb-3 leading-snug">
                  {s.title}
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-[#4a4f5e] flex-1">
                  {s.desc}
                </p>
                <span className="inline-flex items-center gap-1.5 mt-5 text-[14px] font-semibold text-[#00AAFF] group-hover:gap-2.5 transition-all">
                  Learn More
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── WHY CHOOSE PIXELWAVE ─── */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-4 text-center">
            Why Businesses Choose PixelWave for Their Web Presence
          </h2>
          <p className="text-lg leading-relaxed text-[#4a4f5e] text-center max-w-[800px] mx-auto mb-12">
            In a crowded digital marketplace, your website needs to do more than
            look good — it needs to perform. At PixelWave, we combine strategic
            thinking, creative design, and technical excellence to deliver
            websites that generate real business results.
          </p>

          {/* Checklist */}
          <div className="max-w-[640px] mx-auto mb-16">
            {whyChoosePoints.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 py-3 border-b border-[#eef1f6] last:border-b-0"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0 mt-0.5"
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
                <span className="text-[15px] text-[#2a2f3e]">{point}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-[#f4f7fc] rounded-xl p-6 text-center"
              >
                <p className="text-[clamp(28px,3vw,38px)] font-bold text-[#00AAFF] mb-1">
                  {s.value}
                </p>
                <p className="text-[13px] text-[#5a5f6e] font-medium">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OUR PROVEN PROCESS ─── */}
      <section className="bg-[#1a1f2e] py-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-white mb-4 text-center">
            Our Proven Process
          </h2>
          <p className="text-[16px] leading-relaxed text-white/70 text-center max-w-[700px] mx-auto mb-14">
            From first conversation to final launch, we follow a structured
            process that keeps you informed and in control every step of the way.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((p) => (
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

      {/* ─── CTA SECTION ─── */}
      <section className="bg-gradient-to-r from-[#00AAFF] to-[#0077cc] py-20 px-6 md:px-12">
        <div className="max-w-[700px] mx-auto text-center">
          <h2 className="text-[clamp(26px,4vw,38px)] font-semibold text-white mb-4">
            Ready to Build Something Great?
          </h2>
          <p className="text-[17px] leading-relaxed text-white/90 mb-8">
            Let&apos;s talk about your project. Our team is ready to help you
            create a website that drives real results for your business.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-9 py-4 bg-white text-[#1a1f2e] text-[15px] font-semibold no-underline rounded hover:bg-[#f0f0f0] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition-all"
          >
            Start Your Project Today
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
