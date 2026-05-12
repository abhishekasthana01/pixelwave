"use client";

import { useState } from "react";

const services = [
  {
    title: "AI Chatbots & Virtual Assistants",
    desc: "Deploy intelligent conversational AI that handles customer inquiries, qualifies leads, books appointments, and provides 24/7 support — all without adding headcount. Our chatbots learn and improve with every interaction.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="8" y="6" width="32" height="28" rx="4" stroke="#00AAFF" strokeWidth="2" />
        <path d="M18 38l-4 6M30 38l4 6" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" />
        <circle cx="18" cy="20" r="2.5" fill="#00AAFF" opacity="0.4" />
        <circle cx="30" cy="20" r="2.5" fill="#00AAFF" opacity="0.4" />
        <path d="M18 27c2 2 10 2 12 0" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Predictive Analytics & Intelligence",
    desc: "Transform raw data into strategic advantage. Our AI models analyze historical patterns to forecast sales trends, predict customer churn, optimize pricing, and surface opportunities you'd otherwise miss.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M6 38l8-12 8 6 8-16 8 8" stroke="#00AAFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14" cy="26" r="3" stroke="#00AAFF" strokeWidth="1.5" />
        <circle cx="22" cy="32" r="3" stroke="#00AAFF" strokeWidth="1.5" />
        <circle cx="30" cy="16" r="3" stroke="#00AAFF" strokeWidth="1.5" />
        <circle cx="38" cy="24" r="3" stroke="#00AAFF" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Workflow Automation",
    desc: "Eliminate repetitive manual tasks that drain your team's time and energy. We build intelligent automation pipelines that handle data entry, report generation, email workflows, and cross-system integrations.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="6" y="6" width="12" height="12" rx="2" stroke="#00AAFF" strokeWidth="2" />
        <rect x="30" y="6" width="12" height="12" rx="2" stroke="#00AAFF" strokeWidth="2" />
        <rect x="18" y="30" width="12" height="12" rx="2" stroke="#00AAFF" strokeWidth="2" />
        <path d="M18 12h12M12 18v18l6 0M36 18v12l-6 6" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Natural Language Data Querying",
    desc: "Ask your business data questions in plain English and get instant, accurate answers. Our AI-powered data interfaces make complex analytics accessible to every member of your team, no SQL required.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="6" y="8" width="36" height="26" rx="3" stroke="#00AAFF" strokeWidth="2" />
        <path d="M12 18h24M12 24h16" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        <path d="M32 28l6 6" stroke="#00AAFF" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="30" cy="26" r="4" stroke="#00AAFF" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Custom AI Model Development",
    desc: "Off-the-shelf AI tools have limits. We build custom machine learning models trained on your specific data, tuned for your industry, and optimized for your unique business objectives.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <circle cx="24" cy="12" r="4" stroke="#00AAFF" strokeWidth="2" />
        <circle cx="12" cy="28" r="4" stroke="#00AAFF" strokeWidth="2" />
        <circle cx="36" cy="28" r="4" stroke="#00AAFF" strokeWidth="2" />
        <circle cx="24" cy="38" r="3" stroke="#00AAFF" strokeWidth="2" />
        <path d="M24 16l-10 10M24 16l10 10M12 32l12 4M36 32l-12 4" stroke="#00AAFF" strokeWidth="1.5" opacity="0.4" />
      </svg>
    ),
  },
  {
    title: "Responsible AI Implementation",
    desc: "We build AI solutions with ethics, transparency, and security at the forefront. Every implementation includes bias auditing, explainability features, and robust data privacy safeguards.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M24 4l16 8v12c0 10-8 18-16 20C16 42 8 34 8 24V12l16-8z" stroke="#00AAFF" strokeWidth="2" />
        <path d="M16 24l5 5 10-10" stroke="#00AAFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function NeuralCards() {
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
            className="group bg-white rounded-2xl p-8 border border-[#e8ecf2] transition-all duration-300 flex flex-col"
            style={{
              transform: isHovered ? "translateY(-6px)" : "translateY(0)",
              boxShadow: isHovered
                ? "0 12px 40px rgba(0,0,0,0.08)"
                : "0 4px 20px rgba(0,0,0,0.04)",
              borderColor: isHovered ? "rgba(0,170,255,0.3)" : "#e8ecf2",
            }}
          >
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

            {/* Bottom connector line — unique touch */}
            <div className="mt-6 flex items-center gap-2">
              <div
                className="h-[2px] rounded-full bg-[#00AAFF] transition-all duration-500"
                style={{ width: isHovered ? "48px" : "24px", opacity: isHovered ? 1 : 0.3 }}
              />
              <div
                className="w-2 h-2 rounded-full border-[1.5px] border-[#00AAFF] transition-all duration-500"
                style={{ opacity: isHovered ? 1 : 0.3, transform: isHovered ? "scale(1.2)" : "scale(1)" }}
              />
              <div
                className="h-[2px] rounded-full bg-[#00AAFF]/20 transition-all duration-500"
                style={{ width: isHovered ? "32px" : "16px" }}
              />
              <div
                className="w-1.5 h-1.5 rounded-full bg-[#00AAFF] transition-all duration-500"
                style={{ opacity: isHovered ? 0.6 : 0.15 }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
