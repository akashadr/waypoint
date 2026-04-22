"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Explorer",
    price: { monthly: 0, yearly: 0 },
    description: "Perfect for occasional travelers who want smarter planning.",
    cta: "Start for free",
    ctaStyle: "border",
    features: [
      "3 trip itineraries per year",
      "AI planner (up to 7 days)",
      "Basic recommendations",
      "Offline map access",
      "Email support",
    ],
    missing: ["Group collaboration", "Instant replanning", "Priority support"],
  },
  {
    name: "Voyager",
    price: { monthly: 12, yearly: 9 },
    description: "For the regular traveler who wants a full-powered travel OS.",
    cta: "Start free trial",
    ctaStyle: "primary",
    popular: true,
    features: [
      "Unlimited trip itineraries",
      "AI planner (unlimited days)",
      "Local intel & hidden gems",
      "Offline maps + alerts",
      "Instant replanning",
      "Group trips (up to 6)",
      "Priority support",
    ],
    missing: ["White-glove concierge", "API access"],
  },
  {
    name: "Nomad",
    price: { monthly: 29, yearly: 22 },
    description: "For power travelers, creators, and those who live on the road.",
    cta: "Start free trial",
    ctaStyle: "dark",
    features: [
      "Everything in Voyager",
      "Unlimited group size",
      "White-glove concierge",
      "Custom trip templates",
      "API access & integrations",
      "Dedicated account manager",
      "Early access to new features",
    ],
    missing: [],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" ref={ref} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
            Simple pricing
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Travel more, spend less
            <br />
            <span className="gradient-text">on planning</span>
          </h2>
          <p className="text-xl text-gray-500 mb-8">
            Start free. Upgrade when you're ready.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-full p-1 shadow-sm">
            <button
              onClick={() => setYearly(false)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                !yearly
                  ? "bg-gray-900 text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                yearly
                  ? "bg-gray-900 text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Yearly
              <span className="bg-green-400 text-green-900 text-xs font-bold px-1.5 py-0.5 rounded-full">
                -25%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative bg-white rounded-3xl p-8 border transition-all ${
                plan.popular
                  ? "border-blue-500 shadow-xl shadow-blue-100 scale-[1.02]"
                  : "border-gray-200 hover:border-gray-300 hover:shadow-lg"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 bg-gradient-to-r from-blue-500 to-violet-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    <Zap className="w-3 h-3" />
                    Most popular
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-bold text-lg text-gray-900 mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4">{plan.description}</p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-black text-gray-900">
                    ${yearly ? plan.price.yearly : plan.price.monthly}
                  </span>
                  {(plan.price.monthly > 0 || plan.price.yearly > 0) && (
                    <span className="text-gray-400 mb-1.5">/mo</span>
                  )}
                  {plan.price.monthly === 0 && (
                    <span className="text-gray-400 mb-1.5 text-lg font-medium">
                      Free
                    </span>
                  )}
                </div>
                {yearly && plan.price.monthly > 0 && (
                  <p className="text-xs text-gray-400 mt-1">
                    Billed ${plan.price.yearly * 12}/year
                    <span className="text-green-600 font-medium ml-1">
                      (save ${(plan.price.monthly - plan.price.yearly) * 12}/yr)
                    </span>
                  </p>
                )}
              </div>

              <a
                href="#hero-cta"
                className={`block w-full text-center py-3 rounded-2xl text-sm font-semibold transition-all mb-7 ${
                  plan.ctaStyle === "primary"
                    ? "bg-gradient-to-r from-blue-500 to-violet-600 text-white hover:shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5"
                    : plan.ctaStyle === "dark"
                    ? "bg-gray-900 text-white hover:bg-gray-800 hover:-translate-y-0.5 hover:shadow-lg"
                    : "border-2 border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                {plan.cta}
              </a>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <div className="w-4 h-4 mt-0.5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 text-green-600" strokeWidth={3} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Trust note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-sm text-gray-400 mt-10"
        >
          All plans include a 14-day free trial. No credit card required.
          Cancel anytime.
        </motion.p>
      </div>
    </section>
  );
}
