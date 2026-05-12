"use client";

import { useState } from "react";

const defaultItems = [
  {
    title: "Office Buildings",
    desc: "Keep your workforce fueled and productive with convenient access to snacks, beverages, and essentials throughout the workday.",
    bg: "linear-gradient(135deg, #0a1628 0%, #1a2f4e 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M9 22V12h6v10M9 6h.01M15 6h.01M9 10h.01M15 10h.01" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Gyms & Fitness Centers",
    desc: "Capitalize on post-workout nutrition needs with protein bars, sports drinks, and supplements available 24/7.",
    bg: "linear-gradient(135deg, #1a2a1a 0%, #2d4a2d 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M6.5 6.5l11 11M21 3l-3 3M3 21l3-3M18 6l-1.5-1.5M6 18l-1.5-1.5" strokeLinecap="round" />
        <path d="M14 4l6 6M4 14l6 6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Hotels & Hospitality",
    desc: "Enhance the guest experience with premium vending options available around the clock in lobbies, hallways, and pool areas.",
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
    title: "Schools & Universities",
    desc: "Provide students and staff with healthy, affordable options while generating passive revenue for your institution.",
    bg: "linear-gradient(135deg, #2a1a2e 0%, #3d1f47 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M22 10l-10-6L2 10l10 6 10-6z" />
        <path d="M6 12v5c0 2 3 4 6 4s6-2 6-4v-5" strokeLinecap="round" />
        <path d="M22 10v6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Healthcare Facilities",
    desc: "Serve patients, visitors, and staff with nutritious options and essential items in waiting rooms and break areas.",
    bg: "linear-gradient(135deg, #0a2028 0%, #134e5e 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M12 8v8M8 12h8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Retail & Shopping",
    desc: "Capture impulse purchases and extend your revenue hours with strategically placed machines in high-traffic areas.",
    bg: "linear-gradient(135deg, #2a1a0a 0%, #4a3020 100%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <path d="M3 6h18M16 10a4 4 0 01-8 0" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function ExpandableCards({ items = defaultItems }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      {/* Desktop: horizontal expandable */}
      <div className="hidden md:flex gap-3 h-[400px] w-full">
        {items.map((item, i) => {
          const isActive = activeIndex === i;
          return (
            <div
              key={item.title}
              onMouseEnter={() => setActiveIndex(i)}
              className="relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ease-in-out"
              style={{
                flex: isActive ? "5" : "1",
                background: item.bg,
                minWidth: isActive ? "0" : "60px",
              }}
            >
              {/* Dark overlay for inactive cards */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background: "rgba(0,0,0,0.3)",
                  opacity: isActive ? 0 : 1,
                }}
              />

              {/* Icon circle — always visible */}
              <div
                className="absolute z-10 transition-all duration-500"
                style={{
                  top: isActive ? "24px" : "50%",
                  left: isActive ? "28px" : "50%",
                  transform: isActive ? "none" : "translate(-50%, -50%)",
                }}
              >
                <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#1a1f2e] shadow-[0_4px_16px_rgba(0,0,0,0.15)]">
                  {item.icon}
                </div>
              </div>

              {/* Content — only visible when active */}
              <div
                className="absolute bottom-0 left-0 right-0 p-7 md:p-9 transition-opacity duration-500 z-10"
                style={{
                  opacity: isActive ? 1 : 0,
                  pointerEvents: isActive ? "auto" : "none",
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)",
                  }}
                />
                <div className="relative z-10">
                  <h3 className="text-[clamp(20px,2.5vw,26px)] font-bold text-white mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[13px] md:text-[14px] leading-[1.6] text-white/80 mb-5 max-w-[500px]">
                    {item.desc}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center px-5 py-2.5 bg-white text-[#1a1f2e] text-[13px] font-semibold no-underline rounded-full hover:bg-white/90 transition-colors"
                  >
                    Explore More
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile: vertical stack */}
      <div className="flex md:hidden flex-col gap-4">
        {items.map((item, i) => {
          const isActive = activeIndex === i;
          return (
            <div
              key={item.title}
              onClick={() => setActiveIndex(i)}
              className="relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-400"
              style={{
                background: item.bg,
                height: isActive ? "280px" : "64px",
              }}
            >
              {/* Dark overlay for inactive */}
              <div
                className="absolute inset-0 transition-opacity duration-400"
                style={{
                  background: "rgba(0,0,0,0.3)",
                  opacity: isActive ? 0 : 1,
                }}
              />

              {/* Collapsed header row */}
              <div
                className="absolute top-0 left-0 right-0 z-10 flex items-center gap-3 px-5 h-[64px] transition-opacity duration-400"
                style={{ opacity: isActive ? 0 : 1 }}
              >
                <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-[#1a1f2e] shrink-0">
                  {item.icon}
                </div>
                <span className="text-[15px] font-semibold text-white">
                  {item.title}
                </span>
              </div>

              {/* Expanded content */}
              <div
                className="absolute inset-0 z-10 flex flex-col justify-end p-6 transition-opacity duration-400"
                style={{
                  opacity: isActive ? 1 : 0,
                  pointerEvents: isActive ? "auto" : "none",
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)",
                  }}
                />
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-[#1a1f2e] mb-3">
                    {item.icon}
                  </div>
                  <h3 className="text-[20px] font-bold text-white mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-white/80 mb-4">
                    {item.desc}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center px-5 py-2 bg-white text-[#1a1f2e] text-[13px] font-semibold no-underline rounded-full"
                  >
                    Explore More
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

