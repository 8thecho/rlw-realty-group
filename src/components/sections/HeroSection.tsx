"use client";
import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";

const stats = [
  { value: "12k+", label: "Agents Trained" },
  { value: "50k+", label: "Books Sold" },
  { value: "3", label: "Flagship Programs" },
  { value: "#1", label: "Amazon Bestseller" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#050C1A] flex items-center overflow-hidden">
      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(200,205,214,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(200,205,214,0.04) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      {/* Radial glow */}
      <div className="pointer-events-none absolute right-[-10%] top-[-10%] h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle,rgba(168,176,190,0.1)_0%,transparent_65%)]" />
      <div className="pointer-events-none absolute bottom-[-5%] left-[10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(21,42,84,0.5)_0%,transparent_65%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-24 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left */}
          <div className="flex-1 flex flex-col gap-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(200,205,214,0.2)] bg-[rgba(200,205,214,0.06)] px-4 py-2 w-fit"
            >
              <span className="h-2 w-2 rounded-full bg-[#A8B0BE] animate-pulse" />
              <span className="text-xs font-medium text-[#A8B0BE] tracking-widest uppercase">
                Founder · SE7EN University · AI Advantage Academy
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-black text-[#F4F5F7] leading-[0.95] tracking-tight"
            >
              Real estate,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C8CDD6] to-[#6B7585]">
                reimagined
              </span>
              <br />
              by AI.
            </motion.h1>

            {/* Subhead */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-[#6B7585] leading-relaxed max-w-lg"
            >
              Robert L. Wagner teaches agents how to integrate artificial
              intelligence into their daily workflows — without losing
              authenticity, compliance, or the faith-driven purpose behind their
              business.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#coaching"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8CDD6] to-[#A8B0BE] px-7 py-3.5 text-sm font-bold text-[#050C1A] shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                Explore programs <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(200,205,214,0.2)] px-7 py-3.5 text-sm font-medium text-[#A8B0BE] hover:text-[#F4F5F7] hover:border-[rgba(200,205,214,0.4)] transition-all duration-200"
              >
                <Play className="h-3.5 w-3.5" /> Watch free training
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-3"
            >
              <div className="flex">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-[#050C1A] -ml-2 first:ml-0"
                    style={{
                      background: `hsl(${210 + i * 20}, 30%, ${40 + i * 8}%)`,
                    }}
                  />
                ))}
              </div>
              <div>
                <div className="text-[#C8CDD6] text-sm">★★★★★</div>
                <div className="text-[#6B7585] text-xs">
                  Trusted by 12,000+ agents worldwide
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — dashboard card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex-1 w-full max-w-md flex flex-col gap-4"
          >
            {/* Metrics card */}
            <div className="rounded-2xl border border-[rgba(200,205,214,0.1)] bg-[rgba(255,255,255,0.03)] p-6 backdrop-blur-sm flex flex-col gap-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#6B7585]">
                    AI Lead Follow-Up
                  </p>
                  <p className="mt-1 text-3xl font-black text-[#F4F5F7]">
                    47 leads
                  </p>
                </div>
                <span className="rounded-full border border-[rgba(100,200,120,0.3)] bg-[rgba(100,200,120,0.1)] px-3 py-1 text-xs font-semibold text-green-400">
                  +28% MoM
                </span>
              </div>
              {/* Bar chart */}
              <div className="flex items-end gap-2 h-16">
                {[30, 50, 40, 70, 55, 85, 100].map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{
                      height: `${h}%`,
                      background:
                        i === 6
                          ? "linear-gradient(to top, #A8B0BE, #E2E5EA)"
                          : "rgba(168,176,190,0.2)",
                    }}
                    initial={{ scaleY: 0, originY: 1 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.07 }}
                  />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { v: "$2.1M", l: "Pipeline value" },
                  { v: "94%", l: "Response rate" },
                ].map(({ v, l }) => (
                  <div
                    key={l}
                    className="rounded-xl border border-[rgba(200,205,214,0.07)] bg-[rgba(255,255,255,0.02)] p-3"
                  >
                    <p className="text-xl font-black text-[#C8CDD6]">{v}</p>
                    <p className="text-xs text-[#6B7585] mt-0.5">{l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* AI message bubble */}
            <div className="rounded-2xl border border-[rgba(200,205,214,0.15)] bg-[rgba(200,205,214,0.05)] p-5 flex gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C8CDD6] to-[#6B7585]">
                <span className="text-[#050C1A] text-base font-black">✦</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#C8CDD6]">
                  AI drafted a follow-up for Marcus L.
                </p>
                <p className="mt-1 text-sm text-[#6B7585] leading-relaxed">
                  "Hi Marcus, just circling back on the Lakeview property — I
                  found two new listings that perfectly match what you
                  described…"
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px border border-[rgba(200,205,214,0.08)] rounded-2xl overflow-hidden"
        >
          {stats.map(({ value, label }, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-1 bg-[rgba(255,255,255,0.02)] px-6 py-6"
            >
              <span className="text-3xl font-black text-[#C8CDD6]">{value}</span>
              <span className="text-xs text-[#6B7585] tracking-wide">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
