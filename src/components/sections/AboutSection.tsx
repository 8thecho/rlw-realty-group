"use client";
import { motion } from "motion/react";

const pillars = [
  { icon: "✝️", title: "Faith", desc: "Every strategy is rooted in purpose beyond profit." },
  { icon: "🔒", title: "Discipline", desc: "Systems and habits that produce consistent results." },
  { icon: "🤝", title: "Service", desc: "Helping others grow in business, leadership, and life." },
  { icon: "🤖", title: "AI", desc: "Cutting-edge tools without losing the human touch." },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#080D1A] py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          {/* Left — photo placeholder + badge */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-md bg-gradient-to-br from-[#0F2040] to-[#050C1A] border border-[rgba(200,205,214,0.1)] flex items-center justify-center">
              <span className="text-8xl opacity-30">👤</span>
              <p className="absolute bottom-6 left-6 text-xs text-[#6B7585]">
                Photo of Robert L. Wagner
              </p>
            </div>
            {/* Floating credential card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 rounded-2xl border border-[rgba(200,205,214,0.15)] bg-[rgba(5,12,26,0.9)] backdrop-blur p-5 flex flex-col gap-1 max-w-[200px]"
            >
              <span className="text-2xl font-black text-[#C8CDD6]">12k+</span>
              <span className="text-xs text-[#6B7585] leading-tight">
                Agents trained across SE7EN University & AI Advantage Academy
              </span>
            </motion.div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex-1 flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#6B7585]">
                About Robert
              </span>
              <h2 className="text-5xl font-black text-[#F4F5F7] leading-[1] tracking-tight">
                More than a
                <br />
                coach.
              </h2>
            </div>

            <div className="flex flex-col gap-4 text-[#6B7585] text-base leading-relaxed">
              <p>
                Robert L. Wagner is the founder of{" "}
                <span className="text-[#A8B0BE] font-semibold">SE7EN University</span>{" "}
                and{" "}
                <span className="text-[#A8B0BE] font-semibold">AI Advantage Academy</span>,
                where he trains agents to integrate artificial intelligence into
                their daily workflows without losing authenticity or compliance.
              </p>
              <p>
                His practical frameworks blend mindset, prospecting, marketing,
                and AI implementation so agents don't just learn tools — they
                build scalable, sustainable businesses rooted in faith,
                discipline, and service.
              </p>
              <p>
                Robert is passionate about helping others grow in business,
                leadership, and purpose.
              </p>
            </div>

            {/* Pillars */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="flex gap-3 p-4 rounded-xl border border-[rgba(200,205,214,0.08)] bg-[rgba(255,255,255,0.02)]"
                >
                  <span className="text-xl shrink-0">{p.icon}</span>
                  <div>
                    <p className="text-sm font-bold text-[#C8CDD6]">{p.title}</p>
                    <p className="text-xs text-[#6B7585] mt-0.5 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
