"use client";
import { motion } from "motion/react";

const testimonials = [
  {
    quote:
      "Robert doesn't just teach AI tools — he teaches you how to think differently. The R.I.S.E. program changed how I run my entire business. Best investment I've made in my career.",
    name: "Danielle W.",
    role: "Realtor, Houston TX • Top 5% producer",
    color: "from-[#A8B0BE] to-[#6B7585]",
    featured: false,
  },
  {
    quote:
      "We brought Robert in to train our 30-agent team and the shift was immediate. Agents who said they'd never use AI are now automating their follow-ups and closing faster than ever.",
    name: "Marcus T.",
    role: "Team Lead & Broker, Atlanta GA",
    color: "from-[#C8CDD6] to-[#8892A4]",
    featured: true,
  },
  {
    quote:
      "What sets Robert apart is the faith and purpose he brings to everything. This isn't just business coaching — it's life coaching that happens to make you a better agent.",
    name: "Priya S.",
    role: "Independent Agent, Phoenix AZ",
    color: "from-[#8892A4] to-[#3A4454]",
    featured: false,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-[#050C1A] py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4 mb-16 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#6B7585]">
            What agents are saying about Robert
          </span>
          <h2 className="text-5xl font-black text-[#F4F5F7] leading-[1] tracking-tight">
            Real results.
            <br />
            Real agents.
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`flex flex-col gap-6 rounded-2xl p-8 ${
                t.featured
                  ? "border border-[rgba(200,205,214,0.2)] bg-[rgba(200,205,214,0.05)]"
                  : "border border-[rgba(200,205,214,0.08)] bg-[rgba(255,255,255,0.02)]"
              }`}
            >
              <span className="text-[#C8CDD6] tracking-widest">★★★★★</span>
              <p className="text-base text-[#A8B0BE] leading-relaxed italic flex-1">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-[rgba(200,205,214,0.07)]">
                <div
                  className={`h-10 w-10 rounded-full bg-gradient-to-br ${t.color} shrink-0`}
                />
                <div>
                  <p className="text-sm font-bold text-[#F4F5F7]">{t.name}</p>
                  <p className="text-xs text-[#6B7585]">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
