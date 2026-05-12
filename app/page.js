import Image from "next/image";
import Navebar from "@/components/navebar";
import ServiceCard from "@/components/ServiceCard";
import CardScroller from "@/components/CardScroller";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navebar />

      {/* Hero Section */}
      <section id="hero" className="relative w-full h-[calc(100vh-48px)] min-h-[550px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.png"
            alt="Data center server room with blue lighting"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[rgba(0,10,30,0.35)] via-[rgba(0,10,30,0.45)] to-[rgba(0,10,30,0.6)]" />
        <div className="relative z-[2] text-center text-white max-w-[820px] px-6 flex flex-col items-center gap-5">
          <h1 className="text-[clamp(36px,5vw,60px)] font-light leading-tight tracking-tight text-white">
            PixelWave Solutions
          </h1>
          <p className="text-[clamp(16px,2vw,20px)] font-light leading-relaxed text-white/90 max-w-[640px]">
            Modern Solutions For Modern Businesses
          </p>
          <a
            href="#solutions"
            id="explore-solutions-btn"
            className="mt-3 inline-flex items-center justify-center px-7 py-3 bg-white text-[#1a1a1a] text-[15px] font-normal no-underline hover:bg-[#f0f0f0] hover:-translate-y-0.5 transition-all"
          >
            Explore Solutions
          </a>
        </div>
      </section>

      {/* Section 2 — Mission / Intro */}
      <section id="intro" className="bg-[#c8d8f0] pt-20 pb-4 px-12">
        <p className="max-w-[800px] mx-auto text-center text-lg leading-relaxed text-[#2a2f3e]">
          At PixelWave Solutions, our mission is simple: To provide innovative
          solutions tailored to your specific needs. We believe that our clients
          deserve the best, and we strive to exceed.
        </p>
      </section>

      {/* Section 3 — Solutions Cards (Horizontal Scroll with Arrows) */}
      <section id="solutions" className="bg-[#c8d8f0] px-12 pb-20 pt-6">
        <h2 className="text-[clamp(28px,4vw,42px)] font-light text-[#1a1f2e] mb-10">
          Look At Our Solutions
        </h2>

        <CardScroller>
          <ServiceCard
            image="/card-web.png"
            alt="Web Solutions"
            title="Web Solutions"
            desc="Your website is your most powerful sales tool — and we build it to perform. From sleek landing pages to full-scale web applications, PixelWave crafts digital experiences that captivate visitors and convert them into loyal customers."
            href="#web-solutions"
          />
          <ServiceCard
            image="/card-vending.png"
            alt="Vending Machine Services"
            title="Vending Machine Services"
            desc="Turn every location into a revenue-generating touchpoint. PixelWave's smart vending solutions combine cutting-edge hardware with intelligent software to deliver a seamless, cashless experience that keeps customers coming back."
            href="#vending-services"
          />
          <ServiceCard
            image="/card-ai.png"
            alt="AI Services"
            title="AI Services"
            desc="The future of business is intelligent — and we help you get there. PixelWave's AI solutions automate workflows, surface actionable insights from your data, and create personalized customer experiences that drive measurable growth."
            href="#ai-services"
          />
          <ServiceCard
            image="/card-branding.png"
            alt="Company Branding"
            title="Company Branding"
            desc="Your brand is the first impression — make it unforgettable. PixelWave crafts cohesive brand identities that tell your story, build trust, and set you apart from the competition across every touchpoint."
            href="#branding"
          />
          <ServiceCard
            image="/card-ev.png"
            alt="EV Charging Solutions"
            title="EV Charging Solutions"
            desc="Power the future of your business or property. PixelWave designs, installs, and maintains end-to-end EV charging infrastructure that attracts more customers, improves quality of life, and future-proofs your location."
            href="#ev-charging"
          />
        </CardScroller>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}
