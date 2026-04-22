"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How does the AI planner actually work?",
    a: "Waypoint's AI analyzes your travel style, preferences, budget, and travel dates to build a custom itinerary. It pulls from a curated database of 5M+ destinations, reviews, and local insights — then runs everything through a scheduling optimizer to make sure your days actually flow. No filler, no padding.",
  },
  {
    q: "Is it as good as a real travel agent?",
    a: "For most trips, better — and instantly. A travel agent takes days and can't process the volume of data Waypoint analyzes. For highly bespoke luxury travel or complex multi-continent itineraries, our Nomad plan includes white-glove human concierge support on top of the AI.",
  },
  {
    q: "What if I already have flights and hotels booked?",
    a: "Just tell Waypoint what you've already locked in. It'll build your itinerary around your existing bookings and fill in the rest — activities, restaurants, day trips — without touching what you've confirmed.",
  },
  {
    q: "Does it work for group trips?",
    a: "Yes, and it's a game-changer. Everyone in your group gets the app, can vote on activities, see the real-time plan, and split costs automatically. Voyager supports up to 6 people; Nomad supports unlimited group size.",
  },
  {
    q: "What happens when things go wrong mid-trip?",
    a: "Waypoint monitors your itinerary in real-time and alerts you to disruptions — delayed flights, closed venues, bad weather. One tap activates instant replanning, which reconstructs your day (or remaining trip) with alternatives that actually work.",
  },
  {
    q: "Do the maps work without internet?",
    a: "Yes. Your entire itinerary, maps, and saved places are downloaded offline before your trip. You'll never need signal to navigate.",
  },
  {
    q: "Can I cancel my subscription at any time?",
    a: "Absolutely. Cancel from your account page at any time — no questions, no cancellation fee. You'll keep access until the end of your billing period.",
  },
  {
    q: "Is my travel data private?",
    a: "Yes. We never sell your data to third parties. Your itineraries and personal preferences are encrypted and used solely to improve your own experience. See our Privacy Policy for details.",
  },
];

function FAQItem({ faq, delay }: { faq: { q: string; a: string }; delay: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="border border-gray-200 rounded-2xl overflow-hidden bg-white"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 text-sm sm:text-base">
          {faq.q}
        </span>
        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
          {open ? (
            <Minus className="w-3.5 h-3.5 text-gray-600" strokeWidth={2.5} />
          ) : (
            <Plus className="w-3.5 h-3.5 text-gray-600" strokeWidth={2.5} />
          )}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
            FAQ
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Questions? We&apos;ve got{" "}
            <span className="gradient-text">answers</span>
          </h2>
        </motion.div>

        {/* FAQ list */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} faq={faq} delay={i * 0.05} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-sm text-gray-400 mt-10"
        >
          Still have questions?{" "}
          <a href="mailto:hello@usewaypoint.com" className="text-blue-600 hover:underline font-medium">
            Chat with us
          </a>
        </motion.p>
      </div>
    </section>
  );
}
