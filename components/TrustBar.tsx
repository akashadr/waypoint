"use client";

import { useEffect, useRef } from "react";

const logos = [
  "TechCrunch",
  "Forbes",
  "The Verge",
  "Product Hunt",
  "Wired",
  "Fast Company",
  "Inc.",
  "Business Insider",
];

const stats = [
  { value: "50K+", label: "Trips planned" },
  { value: "4.9★", label: "App Store rating" },
  { value: "180+", label: "Countries covered" },
  { value: "23 min", label: "Avg. plan time" },
];

export default function TrustBar() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let pos = 0;
    const step = () => {
      pos += 0.4;
      if (pos >= el.scrollWidth / 2) pos = 0;
      el.style.transform = `translateX(-${pos}px)`;
      requestAnimationFrame(step);
    };
    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-14">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-black text-gray-900 tracking-tight">
                {stat.value}
              </p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* As seen in */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest text-center mb-6">
            As seen in
          </p>
          <div className="overflow-hidden">
            <div
              ref={scrollRef}
              className="flex gap-10 will-change-transform"
              style={{ width: "max-content" }}
            >
              {[...logos, ...logos].map((logo, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center px-4 py-2 whitespace-nowrap"
                >
                  <span className="text-lg font-bold text-gray-300 hover:text-gray-400 transition-colors cursor-default select-none">
                    {logo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
