"use client";
import { motion } from "motion/react";
import { ArrowRight, Clock, Star } from "lucide-react";

const courses = [
  {
    badge: "BESTSELLER",
    badgeColor: "#C8CDD6",
    level: "Beginner",
    levelColor: "#A8B0BE",
    hours: "6 hrs",
    emoji: "🤖",
    bg: "from-[#0F2040] to-[#0A1628]",
    title: "R.I.S.E. Coaching Program",
    description:
      "Robert's signature 3-month program. Master the systems and strategies to elevate your real estate career with AI, accountability, and purpose-driven execution.",
    price: "$497",
    originalPrice: "$797",
    rating: "4.9",
    reviews: "1.2k",
  },
  {
    badge: "ADVANCED",
    badgeColor: "#8892A4",
    level: "Intermediate",
    levelColor: "#8892A4",
    hours: "12 hrs",
    emoji: "🏠",
    bg: "from-[#1A1810] to-[#0A0E1A]",
    title: "AI Advantage Academy: Core",
    description:
      "Learn to integrate AI into your daily workflow — from listing descriptions and lead follow-up to marketing automation — without losing your authentic voice.",
    price: "$297",
    originalPrice: "$497",
    rating: "4.8",
    reviews: "847",
  },
  {
    badge: "MASTERCLASS",
    badgeColor: "#6B7585",
    level: "All levels",
    levelColor: "#6B7585",
    hours: "20 hrs",
    emoji: "📊",
    bg: "from-[#101A14] to-[#0A0E1A]",
    title: "The Complete Agent Blueprint",
    description:
      "The full SE7EN system: AI, prospecting, mindset, marketing, and leadership. Built for agents ready to scale to 7 figures with faith and discipline as the foundation.",
    price: "$997",
    originalPrice: "$1,497",
    rating: "4.9",
    reviews: "532",
  },
];

export default function CoursesSection() {
  return (
    <section id="se7en" className="bg-[#080D1A] py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-16"
        >
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#6B7585]">
              SE7EN University & AI Advantage Academy
            </span>
            <h2 className="text-5xl font-black text-[#F4F5F7] leading-[1] tracking-tight">
              Learn at your
              <br />
              own pace.
            </h2>
          </div>
          <a
            href="https://se7enuniversity.thinkific.com/collections"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(200,205,214,0.2)] px-6 py-3 text-sm font-semibold text-[#A8B0BE] hover:text-[#F4F5F7] hover:border-[rgba(200,205,214,0.4)] transition-all duration-200"
          >
            View all courses <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        {/* Course cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {courses.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col rounded-2xl overflow-hidden border border-[rgba(200,205,214,0.08)] bg-[rgba(255,255,255,0.02)] hover:border-[rgba(200,205,214,0.18)] transition-all duration-300 group"
            >
              {/* Thumbnail */}
              <div
                className={`relative h-44 bg-gradient-to-br ${c.bg} flex items-center justify-center`}
              >
                <span className="text-5xl z-10">{c.emoji}</span>
                <span
                  className="absolute top-4 left-4 rounded-md px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase"
                  style={{
                    backgroundColor: `${c.badgeColor}20`,
                    color: c.badgeColor,
                    border: `1px solid ${c.badgeColor}40`,
                  }}
                >
                  {c.badge}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-col gap-4 p-6 flex-1">
                {/* Tags */}
                <div className="flex gap-2">
                  <span
                    className="rounded-md px-2.5 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: `${c.levelColor}15`,
                      color: c.levelColor,
                    }}
                  >
                    {c.level}
                  </span>
                  <span className="flex items-center gap-1 rounded-md px-2.5 py-1 text-xs text-[#6B7585] bg-[rgba(255,255,255,0.04)]">
                    <Clock className="h-3 w-3" /> {c.hours}
                  </span>
                </div>

                <h3 className="text-lg font-black text-[#F4F5F7] leading-snug tracking-tight">
                  {c.title}
                </h3>
                <p className="text-sm text-[#6B7585] leading-relaxed flex-1">
                  {c.description}
                </p>

                {/* Footer */}
                <div className="flex items-end justify-between pt-4 border-t border-[rgba(200,205,214,0.06)]">
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-[#C8CDD6]">
                      {c.price}
                    </span>
                    <span className="text-xs text-[#6B7585] line-through">
                      {c.originalPrice}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-[#C8CDD6] text-[#C8CDD6]" />
                    <span className="text-sm font-semibold text-[#C8CDD6]">
                      {c.rating}
                    </span>
                    <span className="text-xs text-[#6B7585]">({c.reviews})</span>
                  </div>
                </div>

                <a
                  href="https://se7enuniversity.thinkific.com/collections"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[rgba(200,205,214,0.08)] border border-[rgba(200,205,214,0.12)] py-3 text-sm font-semibold text-[#C8CDD6] hover:bg-[rgba(200,205,214,0.14)] transition-all duration-200 group-hover:border-[rgba(200,205,214,0.25)]"
                >
                  Enroll now <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
