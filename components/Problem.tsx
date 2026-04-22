"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { X, Check } from "lucide-react";

const painPoints = [
  "Drowning in 40 browser tabs of conflicting reviews",
  "Copy-pasting into a spreadsheet that breaks day 1",
  "Guessing if flights + hotels actually align",
  "Realizing the museum is closed on Tuesdays — after arriving",
  "Missing local gems because TripAdvisor only shows tourist traps",
  "Rebooking everything when plans change mid-trip",
];

const waypointWins = [
  "One intelligent itinerary, built around your style",
  "All bookings synced and cross-checked automatically",
  "Smart scheduling with real-time logistics",
  "Live hours, seasonal tips, and local intel baked in",
  "Curated recommendations from locals, not algorithms",
  "Instant replanning with one tap if anything shifts",
];

export default function Problem() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
            The old way vs. Waypoint
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Trip planning is{" "}
            <span className="gradient-text-warm">broken.</span>
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            The average traveler spends 23 hours planning a single trip. Most of
            that time is wasted on logistics, not dreaming.
          </p>
        </motion.div>

        {/* Comparison */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-red-50 border border-red-100 rounded-3xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <X className="w-4 h-4 text-red-500" strokeWidth={2.5} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                The old way
              </h3>
            </div>
            <ul className="space-y-3">
              {painPoints.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-3 text-sm text-gray-600"
                >
                  <div className="w-5 h-5 mt-0.5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <X className="w-2.5 h-2.5 text-red-400" strokeWidth={2.5} />
                  </div>
                  {point}
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-red-100">
              <p className="text-2xl font-black text-red-500">23 hours</p>
              <p className="text-xs text-gray-500 mt-1">average planning time per trip</p>
            </div>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-100 rounded-3xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-blue-600" strokeWidth={2.5} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                With Waypoint
              </h3>
            </div>
            <ul className="space-y-3">
              {waypointWins.map((win, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-3 text-sm text-gray-700"
                >
                  <div className="w-5 h-5 mt-0.5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-2.5 h-2.5 text-blue-600" strokeWidth={2.5} />
                  </div>
                  {win}
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-blue-100">
              <p className="text-2xl font-black text-blue-600">23 minutes</p>
              <p className="text-xs text-gray-500 mt-1">average planning time with Waypoint</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
