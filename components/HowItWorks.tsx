"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageSquare, Wand2, Map } from "lucide-react";
import Image from "next/image";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Tell us how you travel",
    description:
      "Answer a few quick questions. Solo or couple? Foodie or adventurer? Luxury or budget? Hectic or slow? Waypoint learns your style — not a one-size template.",
    highlight: "2-minute setup",
    color: "blue",
    image: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=600&h=400&fit=crop",
  },
  {
    number: "02",
    icon: Wand2,
    title: "AI builds your perfect plan",
    description:
      "Our AI cross-references thousands of sources — travel blogs, local forums, weather patterns, crowd data — to build a day-by-day itinerary with zero filler.",
    highlight: "Done in 60 seconds",
    color: "violet",
    image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=600&h=400&fit=crop",
  },
  {
    number: "03",
    icon: Map,
    title: "Go. We handle the rest.",
    description:
      "Get real-time alerts, one-tap rebooking when things change, offline maps, and a personal AI concierge available 24/7 on the ground. Travel without the stress.",
    highlight: "24/7 support",
    color: "emerald",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&h=400&fit=crop",
  },
];

const colorMap = {
  blue: {
    badge: "bg-blue-50 text-blue-600 border-blue-100",
    number: "text-blue-500",
    icon: "bg-blue-100 text-blue-600",
    line: "bg-blue-200",
  },
  violet: {
    badge: "bg-violet-50 text-violet-600 border-violet-100",
    number: "text-violet-500",
    icon: "bg-violet-100 text-violet-600",
    line: "bg-violet-200",
  },
  emerald: {
    badge: "bg-emerald-50 text-emerald-600 border-emerald-100",
    number: "text-emerald-500",
    icon: "bg-emerald-100 text-emerald-600",
    line: "bg-emerald-200",
  },
};

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
            How it works
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Three steps to your{" "}
            <span className="gradient-text">best trip yet</span>
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            From blank page to ready-to-book itinerary in under 5 minutes.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-16 lg:space-y-24">
          {steps.map((step, i) => {
            const colors = colorMap[step.color as keyof typeof colorMap];
            const Icon = step.icon;
            const isEven = i % 2 === 1;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  isEven ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                {/* Content */}
                <div className={isEven ? "lg:col-start-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-5xl font-black opacity-20 ${colors.number}`}>
                      {step.number}
                    </span>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${colors.icon}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-500 leading-relaxed mb-5">
                    {step.description}
                  </p>
                  <span className={`inline-flex items-center gap-1.5 text-sm font-semibold border px-3.5 py-1.5 rounded-full ${colors.badge}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                    {step.highlight}
                  </span>
                </div>

                {/* Image */}
                <div className={isEven ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <div className="rounded-3xl overflow-hidden shadow-xl aspect-[3/2]">
                    <Image
                      src={step.image}
                      alt={step.title}
                      width={600}
                      height={400}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
