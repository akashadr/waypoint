"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Sarah Chen",
    handle: "@sarahexplores",
    role: "Travel photographer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
    rating: 5,
    text: "I've tried every travel app on the market. Waypoint is the first one that actually understands how I travel. My Kyoto itinerary was perfect — temples in the morning, food markets in the evening, and none of the tourist traps.",
    trip: "Kyoto & Osaka, 10 days",
  },
  {
    name: "Marcus Rivera",
    handle: "@marcusonthemove",
    role: "Remote worker & slow traveler",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    rating: 5,
    text: "We had a flight cancelled on day 3 of our Patagonia trip. One tap in Waypoint and the whole week was replanned — new flights, new accommodations, even a better hiking route we wouldn't have found on our own.",
    trip: "Patagonia, 2 weeks",
  },
  {
    name: "Priya Nair",
    handle: "@priya.wanders",
    role: "Group trip organizer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    rating: 5,
    text: "Organizing 8 people across 3 countries was my nightmare. Waypoint made the group coordination actually fun. Everyone voted on activities, splits were automatic, and we had zero arguments. That's a miracle.",
    trip: "Southeast Asia, 3 weeks",
  },
  {
    name: "James Liu",
    handle: "@jamesliuphotos",
    role: "Photographer & adventurer",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    rating: 5,
    text: "The local recommendations are what set it apart. Every restaurant, every viewpoint was somewhere only locals know. I've never eaten so well or found so many hidden spots. This is not a TripAdvisor clone.",
    trip: "Morocco & Portugal, 12 days",
  },
  {
    name: "Emma Fitzgerald",
    handle: "@emmafitztravel",
    role: "Digital nomad",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
    rating: 5,
    text: "I was skeptical about another AI app but Waypoint is the real deal. It saved me probably 15 hours of planning for my Balkans trip and the itinerary was genuinely better than anything I'd put together myself.",
    trip: "Balkans road trip, 3 weeks",
  },
  {
    name: "Daniel Park",
    handle: "@danielontheroad",
    role: "Honeymoon planner",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
    rating: 5,
    text: "Planned our entire honeymoon with Waypoint — Amalfi Coast, Capri, then Rome. Every detail was perfect. The accommodation recommendations were stunning boutiques we never would have found otherwise. Worth every penny.",
    trip: "Italian Riviera honeymoon",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const left = testimonials.slice(0, 3);
  const right = testimonials.slice(3);

  return (
    <section id="reviews" ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
            Real travelers, real trips
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Don&apos;t take our word for it
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-gray-600 font-medium">
              4.9 out of 5 from 12,000+ reviews
            </p>
          </div>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-gray-50 border border-gray-100 rounded-2xl p-6 card-hover flex flex-col"
            >
              <Quote className="w-6 h-6 text-gray-200 mb-3 flex-shrink-0" />
              <p className="text-gray-700 leading-relaxed text-sm mb-5 flex-1">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      width={40}
                      height={40}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-400">
                    <span className="font-medium text-gray-600">Trip: </span>
                    {t.trip}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
