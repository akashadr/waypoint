"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  BrainCircuit,
  CalendarDays,
  Hotel,
  MapPin,
  RefreshCw,
  Shield,
  Smartphone,
  Users,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "Adaptive AI Planner",
    description:
      "Learns your preferences over time. The more you travel with Waypoint, the sharper your plans become.",
    color: "blue",
  },
  {
    icon: CalendarDays,
    title: "Smart Scheduling",
    description:
      "Cross-checks opening hours, travel times, and crowd data to sequence your days for maximum joy.",
    color: "violet",
  },
  {
    icon: Hotel,
    title: "Curated Stays",
    description:
      "Handpicked accommodations — boutique hotels, ryokans, villas — aligned with your style and budget.",
    color: "emerald",
  },
  {
    icon: MapPin,
    title: "Local Intel",
    description:
      "Hidden gems, neighborhood guides, and food spots sourced from locals and seasoned travelers — not ads.",
    color: "amber",
  },
  {
    icon: RefreshCw,
    title: "Instant Replanning",
    description:
      "Flight cancelled? It rains. One tap reschedules your entire day without losing a beat.",
    color: "rose",
  },
  {
    icon: Smartphone,
    title: "Offline-First Maps",
    description:
      "Full itinerary and maps work without signal. No roaming surprises, no getting lost.",
    color: "sky",
  },
  {
    icon: Users,
    title: "Group Trips",
    description:
      "Invite travel companions, vote on activities, and split costs automatically. No more group chat chaos.",
    color: "indigo",
  },
  {
    icon: Shield,
    title: "Travel Protection",
    description:
      "Built-in alerts for safety advisories, weather disruptions, and visa requirements. Travel confidently.",
    color: "teal",
  },
];

const colorMap: Record<string, { bg: string; icon: string; border: string }> = {
  blue: { bg: "bg-blue-50", icon: "text-blue-600", border: "border-blue-100" },
  violet: { bg: "bg-violet-50", icon: "text-violet-600", border: "border-violet-100" },
  emerald: { bg: "bg-emerald-50", icon: "text-emerald-600", border: "border-emerald-100" },
  amber: { bg: "bg-amber-50", icon: "text-amber-600", border: "border-amber-100" },
  rose: { bg: "bg-rose-50", icon: "text-rose-600", border: "border-rose-100" },
  sky: { bg: "bg-sky-50", icon: "text-sky-600", border: "border-sky-100" },
  indigo: { bg: "bg-indigo-50", icon: "text-indigo-600", border: "border-indigo-100" },
  teal: { bg: "bg-teal-50", icon: "text-teal-600", border: "border-teal-100" },
};

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" ref={ref} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
            Everything you need
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Your travel OS,{" "}
            <span className="gradient-text">fully loaded</span>
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Every feature you need to plan, book, and travel — in one place.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => {
            const colors = colorMap[feature.color];
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 card-hover"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${colors.bg} ${colors.border} border`}
                >
                  <Icon className={`w-5 h-5 ${colors.icon}`} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
