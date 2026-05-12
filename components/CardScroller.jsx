"use client";

import { useRef } from "react";

export default function CardScroller({ children }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 500;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div>
      {/* Scrollable card row */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory"
      >
        {children}
      </div>

      {/* Arrow Navigation */}
      <div className="flex items-center justify-end gap-4 mt-6 pr-2">
        <button
          onClick={() => scroll("left")}
          aria-label="Scroll left"
          className="w-12 h-12 rounded-full border-2 border-[#1a1f2e] bg-transparent flex items-center justify-center cursor-pointer hover:bg-[#1a1f2e] hover:text-white text-[#1a1f2e] transition-all"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          onClick={() => scroll("right")}
          aria-label="Scroll right"
          className="w-12 h-12 rounded-full border-2 border-[#1a1f2e] bg-transparent flex items-center justify-center cursor-pointer hover:bg-[#1a1f2e] hover:text-white text-[#1a1f2e] transition-all"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
