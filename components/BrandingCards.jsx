"use client";

import { useState } from "react";

export default function BrandingCards({ services }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((s, i) => {
        const isHovered = hoveredIndex === i;
        return (
          <div
            key={s.title}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="group relative bg-white rounded-2xl overflow-hidden border border-[#e8ecf2] transition-all duration-300 flex flex-col"
            style={{
              transform: isHovered ? "translateY(-6px)" : "translateY(0)",
              boxShadow: isHovered
                ? "0 12px 40px rgba(0,0,0,0.08)"
                : "0 4px 20px rgba(0,0,0,0.04)",
              borderColor: isHovered ? "rgba(0,170,255,0.3)" : "#e8ecf2",
            }}
          >
            {/* Left accent strip — brand swatch style */}
            <div
              className="absolute top-0 left-0 w-1 h-full transition-all duration-500"
              style={{
                background: "#00AAFF",
                opacity: isHovered ? 1 : 0.3,
                width: isHovered ? "4px" : "3px",
              }}
            />

            <div className="p-8 pl-10 flex flex-col flex-1">
              {/* Icon */}
              <div className="w-14 h-14 bg-[#00AAFF]/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#00AAFF]/[0.18] transition-colors">
                {s.icon}
              </div>

              <h3 className="text-[18px] font-bold text-[#1a1f2e] mb-3 leading-snug">
                {s.title}
              </h3>
              <p className="text-[14px] leading-[1.7] text-[#5a5f6e] flex-1">
                {s.desc}
              </p>

              {/* Learn more link */}
              <span className="inline-flex items-center gap-1.5 mt-5 text-[14px] font-semibold text-[#00AAFF] group-hover:gap-2.5 transition-all">
                Learn More
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
