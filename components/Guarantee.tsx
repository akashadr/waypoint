"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, RefreshCw, Lock, Headphones } from "lucide-react";

const guarantees = [
  {
    icon: ShieldCheck,
    title: "30-Day Money Back",
    description:
      "Not happy? Get a full refund within 30 days, no questions asked.",
  },
  {
    icon: RefreshCw,
    title: "Cancel Anytime",
    description:
      "No lock-in contracts. Cancel your subscription with one click.",
  },
  {
    icon: Lock,
    title: "Your Data is Yours",
    description:
      "We never sell your data. End-to-end encryption on all personal info.",
  },
  {
    icon: Headphones,
    title: "Human Support",
    description:
      "Real humans available 24/7. Average response time: under 4 minutes.",
  },
];

export default function Guarantee() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {guarantees.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Icon className="w-5 h-5 text-gray-700" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
