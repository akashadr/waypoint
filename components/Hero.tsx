"use client";

import { useState } from "react";
import { ArrowRight, Star, MapPin, Sparkles } from "lucide-react";
import Image from "next/image";

const destinations = [
  { name: "Kyoto", emoji: "🇯🇵", tag: "Cultural" },
  { name: "Amalfi Coast", emoji: "🇮🇹", tag: "Scenic" },
  { name: "Patagonia", emoji: "🇦🇷", tag: "Adventure" },
  { name: "Morocco", emoji: "🇲🇦", tag: "Exotic" },
];

export default function Hero() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#FAFAFA] pt-16">
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/4 w-80 h-80 bg-violet-200/25 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-pink-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-3.5 py-1.5 text-sm font-medium text-gray-700 shadow-sm mb-6">
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />
              AI-powered trip planning
              <span className="bg-blue-50 text-blue-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                New
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
              Your dream trip,{" "}
              <span className="gradient-text">planned in minutes.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              Stop spending 20+ hours across 40 browser tabs. Waypoint builds
              your perfect itinerary — hotels, activities, restaurants — all
              tailored to how{" "}
              <span className="text-gray-800 font-medium">you</span> travel.
            </p>

            {/* Email capture */}
            <div id="hero-cta">
              {!submitted ? (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 bg-white border border-gray-200 rounded-full px-5 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-all hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
                  >
                    Plan my trip
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-3 max-w-md mx-auto lg:mx-0 bg-green-50 border border-green-200 rounded-full px-5 py-3.5">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-green-800">
                    You&apos;re on the list! We&apos;ll be in touch soon.
                  </p>
                </div>
              )}
              <p className="text-xs text-gray-400 mt-3 mx-auto lg:mx-0">
                Free to start. No credit card required.
              </p>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 mt-8 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
                ].map((src, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-gray-200"
                  >
                    <Image
                      src={src}
                      alt="User"
                      width={32}
                      height={32}
                      className="object-cover w-full h-full"
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Loved by <span className="font-semibold text-gray-800">50,000+</span> travelers
                </p>
              </div>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative hidden lg:block">
            {/* Main card */}
            <div className="relative">
              <div className="w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=1000&fit=crop"
                  alt="Beautiful travel destination"
                  width={800}
                  height={1000}
                  className="object-cover w-full h-full"
                  priority
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                {/* Location tag */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-white" />
                    <span className="text-white font-semibold text-lg">Kyoto, Japan</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {["Temples", "Food", "Culture", "Zen"].map((tag) => (
                        <span key={tag} className="text-xs bg-white/20 backdrop-blur text-white px-2.5 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating AI card */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 w-52 animate-float border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-violet-600 rounded-full flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-xs font-semibold text-gray-700">AI Planning</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Building your 7-day Kyoto itinerary...
                </p>
                <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full w-3/4" />
                </div>
              </div>

              {/* Floating destination card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-3 animate-float-delayed border border-gray-100">
                <p className="text-xs font-semibold text-gray-700 mb-2">Next up</p>
                <div className="space-y-1.5">
                  {destinations.slice(1, 3).map((d) => (
                    <div key={d.name} className="flex items-center gap-2">
                      <span className="text-base">{d.emoji}</span>
                      <div>
                        <p className="text-xs font-medium text-gray-800">{d.name}</p>
                        <p className="text-[10px] text-gray-400">{d.tag}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
        <div className="w-px h-8 bg-gray-400 animate-pulse" />
        <p className="text-xs text-gray-400 tracking-widest uppercase">Scroll</p>
      </div>
    </section>
  );
}
