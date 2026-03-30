"use client";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: "🎯",
    number: "01",
    title: "1-on-1 Coaching",
    description:
      "Personalized sessions that meet you where you are. Robert builds your custom AI workflow, accountability plan, and growth strategy around your market and mission.",
    bullets: [
      "AI implementation tailored to your business",
      "Mindset, prospecting & marketing frameworks",
      "Faith-centered accountability structure",
    ],
    cta: "Apply now",
    accent: "#A8B0BE",
    featured: false,
  },
  {
    icon: "⚡",
    number: "02",
    title: "Team & Brokerage Consulting",
    description:
      "Robert works directly with teams and brokerages to audit workflows, implement AI tools, and train agents to adopt new systems with confidence and consistency.",
    bullets: [
      "Full AI readiness audit for your team",
      "Custom training workshops for agents",
      "90-day implementation & support roadmap",
    ],
    cta: "Get started",
    accent: "#C8CDD6",
    featured: true,
  },
  {
    icon: "🎓",
    number: "03",
    title: "Live Training & Speaking",
    description:
      "High-impact keynotes and workshops for conferences, associations, and brokerages. Robert brings energy, practicality, and a message agents actually remember.",
    bullets: [
      "Keynotes, breakouts & half-day workshops",
      "Virtual & in-person formats available",
      "AI tools agents can use the very next day",
    ],
    cta: "Book Robert",
    accent: "#8892A4",
    featured: false,
  },
];

export default function ServicesSection() {
  return (
    <section id="coaching" className="bg-[#050C1A] py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-16"
        >
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#6B7585]">
              How Robert can help you
            </span>
            <h2 className="text-5xl font-black text-[#F4F5F7] leading-[1] tracking-tight">
              Faith. Discipline.
              <br />
              Results.
            </h2>
          </div>
          <p className="text-[#6B7585] text-base leading-relaxed max-w-sm">
            Robert's practical frameworks blend mindset, prospecting, marketing,
            and AI implementation — so agents don't just learn tools, they build
            scalable businesses rooted in purpose.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex flex-col gap-7 rounded-2xl p-8 overflow-hidden ${
                s.featured
                  ? "border border-[rgba(200,205,214,0.25)] bg-gradient-to-b from-[rgba(200,205,214,0.1)] to-[rgba(200,205,214,0.03)]"
                  : "border border-[rgba(200,205,214,0.08)] bg-[rgba(255,255,255,0.02)]"
              }`}
            >
              {s.featured && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8CDD6] to-transparent" />
              )}
              {s.featured && (
                <span className="absolute top-5 right-5 rounded-full border border-[rgba(200,205,214,0.3)] bg-[rgba(200,205,214,0.1)] px-3 py-1 text-[10px] font-bold tracking-widest text-[#C8CDD6] uppercase">
                  Most Popular
                </span>
              )}

              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl border text-2xl"
                style={{
                  borderColor: `${s.accent}30`,
                  backgroundColor: `${s.accent}10`,
                }}
              >
                {s.icon}
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-black text-[#F4F5F7] tracking-tight">
                  {s.title}
                </h3>
                <p className="text-sm text-[#6B7585] leading-relaxed">
                  {s.description}
                </p>
              </div>

              <ul className="flex flex-col gap-2.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm text-[#8892A4]">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: s.accent }}
                    />
                    {b}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-auto inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
                style={{ color: s.accent }}
              >
                {s.cta} <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
