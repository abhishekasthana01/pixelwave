import Navebar from "@/components/navebar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Us — PixelWave Solutions",
  description:
    "We're a Merced-based business solutions company on a mission to bring cutting-edge technology and innovation to the heart of California's Central Valley.",
};

export default function About() {
  return (
    <>
      <Navebar />

      {/* ─── HERO ─── */}
      <section className="bg-[#1a1f2e] py-28 px-6 md:px-12">
        <div className="max-w-[820px] mx-auto text-center">
          <p className="text-[12px] font-semibold text-[#00AAFF] uppercase tracking-[0.2em] mb-5">
            About PixelWave Solutions
          </p>
          <h1 className="text-[clamp(30px,5vw,52px)] font-light leading-tight tracking-tight text-white mb-6">
            We&apos;re a Merced-based business solutions company on a mission to
            bring cutting-edge technology and innovation to the heart of
            California&apos;s Central Valley.
          </h1>
        </div>
      </section>

      {/* ─── KEY NUMBERS ─── */}
      <section className="bg-[#1a1f2e] pb-20 px-6 md:px-12">
        <div className="max-w-[900px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-12">
          {[
            { value: "2024", label: "Year Founded" },
            { value: "Merced, CA", label: "Headquarters" },
            { value: "5", label: "Service Lines" },
            { value: "10+", label: "Websites Launched" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-[clamp(24px,4vw,36px)] font-bold text-[#00AAFF] mb-1">
                {s.value}
              </p>
              <p className="text-[13px] text-white/60 font-medium">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── OUR STORY ─── */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-[760px] mx-auto">
          <p className="text-[12px] font-semibold text-[#00AAFF] uppercase tracking-[0.2em] mb-3">
            Our Story
          </p>
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-8 leading-snug">
            Born in the Central Valley. Built for the Future.
          </h2>
          <div className="flex flex-col gap-5 text-[16px] leading-[1.8] text-[#4a4f5e]">
            <p>
              PixelWave Solutions was founded in 2024 in Merced, California —
              right in the heart of the Central Valley. We started with a simple
              but powerful belief: the Central Valley is the backbone of
              California, and its businesses deserve the same world-class
              technology and innovation that companies in San Francisco or Los
              Angeles take for granted.
            </p>
            <p>
              The Central Valley is home to some of the hardest-working people
              and most resilient businesses in the state. Agriculture, logistics,
              healthcare, retail — the Valley powers industries that feed and
              sustain the entire nation. Yet for too long, the region has been
              overlooked when it comes to digital infrastructure, modern
              marketing, and emerging technology.
            </p>
            <p>
              We built PixelWave to change that. Our team brings together
              expertise in web development, artificial intelligence, smart
              vending, company branding, and EV charging infrastructure — giving
              Central Valley businesses a one-stop partner for every dimension of
              growth in the modern economy.
            </p>
          </div>
        </div>
      </section>

      {/* ─── MISSION & VISION ─── */}
      <section className="bg-[#c8d8f0] py-20 px-6 md:px-12">
        <div className="max-w-[900px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-[12px] font-semibold text-[#00AAFF] uppercase tracking-[0.2em] mb-3">
              Our Mission
            </p>
            <p className="text-[17px] leading-[1.8] text-[#2a2f3e]">
              To empower businesses and communities across the Central Valley —
              and beyond — with innovative, affordable, and results-driven
              technology solutions that create real, lasting impact.
            </p>
          </div>
          <div>
            <p className="text-[12px] font-semibold text-[#00AAFF] uppercase tracking-[0.2em] mb-3">
              Our Vision
            </p>
            <p className="text-[17px] leading-[1.8] text-[#2a2f3e]">
              A Central Valley where every business — from a family-owned
              restaurant in Merced to a regional logistics company in Fresno —
              has access to the technology and expertise it needs to compete and
              thrive in the digital age.
            </p>
          </div>
        </div>
      </section>

      {/* ─── CORE VALUES ─── */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-[900px] mx-auto">
          <p className="text-[12px] font-semibold text-[#00AAFF] uppercase tracking-[0.2em] mb-3 text-center">
            What We Stand For
          </p>
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-[#1a1f2e] mb-14 text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
            {[
              {
                title: "Innovation First",
                desc: "We stay ahead of the curve so our clients never fall behind. Every solution we build leverages the latest technology to give your business a competitive edge.",
              },
              {
                title: "Community Driven",
                desc: "We were born in the Central Valley and we're proud of it. Our mission is to uplift local businesses and organizations with the same tools that power Silicon Valley giants.",
              },
              {
                title: "Client-Centered",
                desc: "Your goals are our goals. We take the time to understand your business, your challenges, and your vision — then we build something that truly fits.",
              },
              {
                title: "Built to Last",
                desc: "We don't cut corners. Every website, every system, every deployment is engineered for reliability, security, and long-term performance.",
              },
              {
                title: "Results Oriented",
                desc: "We measure success the same way you do — in traffic, leads, revenue, and growth. Every decision we make is tied to a real business outcome.",
              },
              {
                title: "Broad Expertise",
                desc: "From web development and AI to vending technology, company branding, and EV infrastructure — we bring a rare breadth of expertise under one roof.",
              },
            ].map((v) => (
              <div key={v.title} className="flex gap-4">
                <div className="shrink-0 w-1 rounded-full bg-[#00AAFF] mt-1" style={{ minHeight: "100%" }} />
                <div>
                  <h3 className="text-[17px] font-bold text-[#1a1f2e] mb-2">
                    {v.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.7] text-[#5a5f6e]">
                    {v.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OUR JOURNEY TIMELINE ─── */}
      <section className="bg-[#1a1f2e] py-20 px-6 md:px-12">
        <div className="max-w-[760px] mx-auto">
          <p className="text-[12px] font-semibold text-[#00AAFF] uppercase tracking-[0.2em] mb-3 text-center">
            How We Got Here
          </p>
          <h2 className="text-[clamp(26px,4vw,40px)] font-light text-white mb-14 text-center">
            Our Journey
          </h2>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[23px] md:left-[27px] top-0 bottom-0 w-px bg-white/10" />

            <div className="flex flex-col gap-12">
              {[
                {
                  year: "2024",
                  title: "Founded in Merced, CA",
                  desc: "PixelWave Solutions was established with a clear mission: to bring world-class digital and business solutions to the Central Valley — a region full of potential that has long been underserved by the tech industry.",
                },
                {
                  year: "2024",
                  title: "First Web Solutions Launched",
                  desc: "We launched our first wave of client websites, combining clean design, fast performance, and industry-leading 256-bit SSL security. Our early clients saw measurable increases in traffic and customer engagement.",
                },
                {
                  year: "2024",
                  title: "Expanded to Vending & AI",
                  desc: "Recognizing the demand for smart, automated business solutions, we expanded our service offering to include intelligent vending machine deployments and AI-powered tools for small and mid-size businesses.",
                },
                {
                  year: "2026",
                  title: "Company Branding & EV Charging",
                  desc: "We added Company Branding and EV Charging Solutions to our portfolio, rounding out a full suite of services that helps businesses look great, operate efficiently, and prepare for the future.",
                },
              ].map((item, i) => (
                <div key={i} className="relative flex gap-6 md:gap-8">
                  {/* Dot */}
                  <div className="relative z-10 shrink-0">
                    <div className="w-[12px] h-[12px] md:w-[14px] md:h-[14px] rounded-full bg-[#00AAFF] mt-1.5 ring-4 ring-[#1a1f2e]" />
                  </div>
                  {/* Content */}
                  <div className="pb-2">
                    <span className="text-[13px] font-bold text-[#00AAFF] uppercase tracking-wider">
                      {item.year}
                    </span>
                    <h3 className="text-[18px] font-semibold text-white mt-1 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.7] text-white/55">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY THE CENTRAL VALLEY ─── */}
      <section className="bg-[#c8d8f0] py-20 px-6 md:px-12">
        <div className="max-w-[760px] mx-auto">
          <p className="text-[12px] font-semibold text-[#00AAFF] uppercase tracking-[0.2em] mb-3">
            Why the Central Valley?
          </p>
          <div className="flex flex-col gap-5 text-[16px] leading-[1.8] text-[#2a2f3e]">
            <p>
              The Central Valley stretches over 450 miles through the heart of
              California, producing more than half of the nation&apos;s fruits,
              vegetables, and nuts. It&apos;s home to over 6 million people,
              thousands of small businesses, and an economy that rivals entire
              states.
            </p>
            <p>
              Yet the Valley has historically been left behind when it comes to
              technology investment, digital infrastructure, and innovation
              resources. We believe that&apos;s not just a missed opportunity —
              it&apos;s a problem worth solving.
            </p>
            <p>
              PixelWave Solutions was founded right here, by people who grew up
              in this region and believe in its potential. We&apos;re not a
              remote agency parachuting in — we&apos;re your neighbors, and
              we&apos;re invested in seeing the Central Valley thrive.
            </p>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="bg-gradient-to-r from-[#00AAFF] to-[#0077cc] py-20 px-6 md:px-12">
        <div className="max-w-[700px] mx-auto text-center">
          <h2 className="text-[clamp(26px,4vw,38px)] font-semibold text-white mb-4">
            Let&apos;s Build Something Together
          </h2>
          <p className="text-[17px] leading-relaxed text-white/90 mb-8">
            Whether you need a website, a brand identity, AI-powered tools, or
            smart infrastructure — PixelWave is ready to be your partner in
            growth.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-9 py-4 bg-white text-[#1a1f2e] text-[15px] font-semibold no-underline rounded hover:bg-[#f0f0f0] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition-all"
          >
            Get in Touch
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
