"use client";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const books = [
  {
    title: "The SE7EN\nAgent Playbook",
    subtitle: "Systems · Strategy · Scale",
    spine: "from-[#A8B0BE] to-[#6B7585]",
    glow: "#A8B0BE",
    icon: "✦",
    width: 180,
    height: 260,
    offset: 0,
  },
  {
    title: "AI Without\nLosing You",
    subtitle: "Authenticity in the AI era",
    spine: "from-[#C8CDD6] to-[#8892A4]",
    glow: "#C8CDD6",
    icon: "🏆",
    width: 165,
    height: 235,
    offset: 20,
  },
  {
    title: "Built on\nPurpose",
    subtitle: "Faith, discipline & business",
    spine: "from-[#6B7585] to-[#3A4454]",
    glow: "#6B7585",
    icon: "🌱",
    width: 155,
    height: 215,
    offset: 40,
  },
];

const stats = [
  { value: "3", label: "Books published" },
  { value: "50k+", label: "Copies sold" },
  { value: "#1", label: "Amazon bestseller" },
];

export default function BooksSection() {
  return (
    <section id="books" className="bg-[#050C1A] py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#6B7585]">
                Books by Robert
              </span>
              <h2 className="text-5xl font-black text-[#F4F5F7] leading-[1] tracking-tight">
                The frameworks agents
                <br />
                are talking about.
              </h2>
              <p className="text-[#6B7585] text-base leading-relaxed max-w-md">
                No fluff, no filler — just practical, faith-rooted strategies
                that help real estate professionals build scalable businesses
                using AI and proven systems.
              </p>
            </div>

            <div className="flex gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8CDD6] to-[#A8B0BE] px-7 py-3.5 text-sm font-bold text-[#050C1A] shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                Shop all books <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(200,205,214,0.2)] px-7 py-3.5 text-sm font-medium text-[#A8B0BE] hover:text-[#F4F5F7] transition-all duration-200"
              >
                Free chapter ↓
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-2">
              {stats.map(({ value, label }, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span className="text-3xl font-black text-[#C8CDD6]">
                    {value}
                  </span>
                  <span className="text-xs text-[#6B7585]">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — book stack */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-end gap-4"
          >
            {books.map((book, i) => (
              <motion.div
                key={book.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                whileHover={{ y: -8 }}
                style={{ marginBottom: book.offset }}
                className="relative cursor-pointer"
              >
                <div
                  className="relative rounded-r-xl rounded-l-md overflow-hidden border border-[rgba(200,205,214,0.15)] shadow-2xl"
                  style={{
                    width: book.width,
                    height: book.height,
                    background: "linear-gradient(145deg, #0F2040, #0A1628)",
                    boxShadow: `8px 8px 32px rgba(0,0,0,0.5), 0 0 40px ${book.glow}20`,
                  }}
                >
                  {/* Spine */}
                  <div
                    className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${book.spine}`}
                  />
                  {/* Icon */}
                  <div className="absolute top-5 right-4 text-2xl">
                    {book.icon}
                  </div>
                  {/* Text */}
                  <div className="absolute bottom-5 left-5 right-4 flex flex-col gap-1">
                    <p className="font-black text-[#F4F5F7] text-sm leading-tight whitespace-pre-line">
                      {book.title}
                    </p>
                    <p className="text-[10px] text-[#6B7585]">{book.subtitle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
