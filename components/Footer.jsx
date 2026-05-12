import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-white border-t-[3px] border-[#1a1f2e]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1.5fr_1.5fr] gap-12 md:gap-8">

          {/* Column 1 — Logo & Brand */}
          <div className="flex flex-col gap-4">
            <a href="/" className="flex items-center gap-2.5 no-underline">
              <Image
                src="/logo.png"
                alt="PixelWave Solutions logo"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <span className="flex items-baseline gap-1.5">
                <span className="text-[#1a1f2e] text-[17px] font-bold tracking-wide">PixelWave</span>
                <span className="text-[#5a5f6e] text-[14px] font-normal tracking-wide">Solutions</span>
              </span>
            </a>
            <p className="text-[13px] italic text-[#5a5f6e] leading-relaxed">
              Coast to Coast Business Solutions
            </p>
            <p className="text-[14px] text-[#1a1f2e] font-semibold">
              Follow us on
            </p>
            <div className="flex items-center gap-4">
              <a href="#" aria-label="Facebook" className="text-[#1a1f2e] hover:text-[#00AAFF] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
              </a>
              <a href="#" aria-label="YouTube" className="text-[#1a1f2e] hover:text-[#00AAFF] transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.43zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z" /></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="text-[#1a1f2e] hover:text-[#00AAFF] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
              <a href="#" aria-label="Instagram" className="text-[#1a1f2e] hover:text-[#00AAFF] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
              </a>
            </div>
          </div>

          {/* Column 2 — Company */}
          <div className="flex flex-col gap-3">
            <h4 className="text-[15px] font-bold text-[#1a1f2e] mb-1">Company</h4>
            <a href="/about" className="text-[14px] text-[#4a4f5e] no-underline hover:text-[#1a1f2e] transition-colors">About Us</a>
            <a href="#contact" className="text-[14px] text-[#4a4f5e] no-underline hover:text-[#1a1f2e] transition-colors">Contact Us</a>
          </div>

          {/* Column 3 — Services */}
          <div className="flex flex-col gap-3">
            <h4 className="text-[15px] font-bold text-[#1a1f2e] mb-1">Services</h4>
            <a href="/web-solutions" className="text-[14px] text-[#4a4f5e] no-underline hover:text-[#1a1f2e] transition-colors">Web Solutions</a>
            <a href="/vending-machine" className="text-[14px] text-[#4a4f5e] no-underline hover:text-[#1a1f2e] transition-colors">Vending Machine Services</a>
            <a href="/ai-services" className="text-[14px] text-[#4a4f5e] no-underline hover:text-[#1a1f2e] transition-colors">AI Services</a>
            <a href="/company-branding" className="text-[14px] text-[#4a4f5e] no-underline hover:text-[#1a1f2e] transition-colors">Company Branding</a>
            <a href="/ev-charging" className="text-[14px] text-[#4a4f5e] no-underline hover:text-[#1a1f2e] transition-colors">EV Charging Solutions</a>
          </div>

          {/* Column 4 — Contact Us */}
          <div className="flex flex-col gap-3">
            <h4 className="text-[15px] font-bold text-[#1a1f2e] mb-1">Contact Us</h4>
            <a href="mailto:info@pixelwavesolutions.com" className="text-[14px] text-[#4a4f5e] no-underline hover:text-[#1a1f2e] transition-colors">
              info@pixelwavesolutions.com
            </a>
            <a
              href="#book"
              className="mt-2 inline-flex items-center justify-center px-5 py-2.5 border-[1.5px] border-[#1a1f2e] rounded text-[#1a1f2e] text-[13px] font-semibold no-underline hover:bg-[#1a1f2e] hover:text-white transition-colors w-fit"
            >
              Book an Appointment!
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#e0e4ea] py-5 px-6 md:px-12">
        <p className="text-center text-[12px] text-[#8a8f9e]">
          © {new Date().getFullYear()} PixelWave Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
