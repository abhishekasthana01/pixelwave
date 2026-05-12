"use client";

import { useState } from "react";

const industries = [
  {
    sector: "E-Commerce",
    title: "Personalized Shopping Experiences",
    desc: "AI-powered product recommendations, dynamic pricing, and intelligent search that increases average order value and reduces cart abandonment.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    sector: "Healthcare",
    title: "Patient Engagement & Triage",
    desc: "Intelligent intake forms, symptom checkers, and appointment scheduling bots that improve patient experience while reducing administrative burden.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    sector: "Real Estate",
    title: "Lead Qualification & Nurturing",
    desc: "AI assistants that qualify prospects, answer property questions, schedule viewings, and keep leads warm around the clock.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path d="M9 22V12h6v10" />
      </svg>
    ),
  },
  {
    sector: "Finance",
    title: "Risk Assessment & Fraud Detection",
    desc: "Machine learning models that analyze transaction patterns in real time to flag anomalies, assess credit risk, and prevent fraudulent activity.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    sector: "Hospitality",
    title: "Guest Experience Automation",
    desc: "Concierge chatbots, automated check-in workflows, and personalized recommendation engines that elevate the guest experience at scale.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    sector: "Manufacturing",
    title: "Predictive Maintenance",
    desc: "AI models that analyze equipment sensor data to predict failures before they occur, reducing downtime and extending asset lifespan.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94L6.23 20.71a2.83 2.83 0 01-4-4l7.24-7.24a6 6 0 017.94-7.94L14.7 6.3z" />
      </svg>
    ),
  },
];

export default function IndustryGrid() {
  const [active, setActive] = useState(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {industries.map((ind, i) => {
        const isActive = active === i;
        return (
          <div
            key={ind.sector}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            className="group bg-white/5 border border-white/10 rounded-xl p-7 transition-all duration-300 cursor-default"
            style={{
              transform: isActive ? "translateY(-4px)" : "translateY(0)",
              background: isActive ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.03)",
              borderColor: isActive ? "rgba(0,170,255,0.25)" : "rgba(255,255,255,0.1)",
              boxShadow: isActive ? "0 8px 30px rgba(0,0,0,0.15)" : "none",
            }}
          >
            {/* Header row */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-11 h-11 rounded-xl bg-[#00AAFF]/10 flex items-center justify-center text-[#00AAFF] shrink-0 group-hover:bg-[#00AAFF]/[0.18] transition-colors">
                {ind.icon}
              </div>
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#00AAFF]/70">
                  {ind.sector}
                </span>
                <h3 className="text-[16px] font-semibold text-white/90 leading-snug mt-0.5">
                  {ind.title}
                </h3>
              </div>
            </div>
            <p className="text-[13.5px] leading-[1.7] text-white/55 group-hover:text-white/70 transition-colors">
              {ind.desc}
            </p>
          </div>
        );
      })}
    </div>
  );
}
