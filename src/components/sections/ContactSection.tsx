"use client";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[#050C1A] py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-[rgba(200,205,214,0.15)] overflow-hidden p-12 lg:p-16 mb-20"
          style={{
            background:
              "linear-gradient(135deg, #0F2040 0%, #0A1628 50%, #0A0E1A 100%)",
          }}
        >
          <div className="pointer-events-none absolute right-[-5%] top-[-20%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(200,205,214,0.08)_0%,transparent_70%)]" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(200,205,214,0.3)] to-transparent" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="flex flex-col gap-4 max-w-xl">
              <h2 className="text-4xl lg:text-5xl font-black text-[#F4F5F7] leading-[1] tracking-tight">
                Ready to build a business
                <br />
                rooted in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C8CDD6] to-[#8892A4]">
                  faith, discipline & AI?
                </span>
              </h2>
              <p className="text-[#6B7585] text-base leading-relaxed">
                Book a free strategy call with Robert. In 30 minutes, you'll
                walk away with clarity on exactly where AI fits into your
                business — and a clear next step forward.
              </p>
            </div>
            <div className="flex flex-col items-center lg:items-start gap-3 shrink-0">
              <a
                href="mailto:hello@rlwrealtygroup.com"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8CDD6] to-[#A8B0BE] px-8 py-4 text-base font-bold text-[#050C1A] shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              >
                Book a free strategy call <ArrowRight className="h-5 w-5" />
              </a>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-[#6B7585]">
                  Limited spots available each month
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact form */}
        <div className="flex flex-col lg:flex-row gap-16">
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
                Contact
              </span>
              <h2 className="text-4xl font-black text-[#F4F5F7] leading-[1] tracking-tight">
                Let's build
                <br />
                something
                <br />
                great.
              </h2>
              <p className="text-[#6B7585] text-base leading-relaxed max-w-xs">
                Tell us about your challenge. We'll respond within one business
                day with a clear path forward.
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-[#6B7585] uppercase tracking-widest">Email</span>
                <span className="text-[#A8B0BE]">hello@rlwrealtygroup.com</span>
              </div>
              <div className="w-48 h-px bg-[rgba(200,205,214,0.1)]" />
              <div className="flex flex-col gap-1">
                <span className="text-xs text-[#6B7585] uppercase tracking-widest">Social</span>
                <div className="flex gap-4">
                  {["YouTube", "Instagram", "LinkedIn", "Podcast"].map((s) => (
                    <a
                      key={s}
                      href="#"
                      className="text-sm text-[#6B7585] hover:text-[#A8B0BE] transition-colors"
                    >
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex-[1.2] flex flex-col gap-4"
          >
            <div className="flex gap-4">
              {["First name", "Last name"].map((p) => (
                <div key={p} className="flex-1 flex flex-col gap-2">
                  <label className="text-xs font-medium text-[#6B7585] uppercase tracking-wider">
                    {p}
                  </label>
                  <input
                    type="text"
                    placeholder={p === "First name" ? "Robert" : "Wagner"}
                    className="h-12 rounded-xl bg-[rgba(200,205,214,0.06)] border border-[rgba(200,205,214,0.1)] px-4 text-sm text-[#A8B0BE] placeholder:text-[#3A4454] focus:outline-none focus:border-[rgba(200,205,214,0.3)] transition-colors"
                  />
                </div>
              ))}
            </div>
            {[
              { label: "Work email", placeholder: "robert@company.com", type: "email" },
              { label: "Company / Brokerage", placeholder: "RLW Realty Group", type: "text" },
            ].map((f) => (
              <div key={f.label} className="flex flex-col gap-2">
                <label className="text-xs font-medium text-[#6B7585] uppercase tracking-wider">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  className="h-12 rounded-xl bg-[rgba(200,205,214,0.06)] border border-[rgba(200,205,214,0.1)] px-4 text-sm text-[#A8B0BE] placeholder:text-[#3A4454] focus:outline-none focus:border-[rgba(200,205,214,0.3)] transition-colors"
                />
              </div>
            ))}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-[#6B7585] uppercase tracking-wider">
                How can Robert help you?
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about your goals or challenges..."
                className="rounded-xl bg-[rgba(200,205,214,0.06)] border border-[rgba(200,205,214,0.1)] px-4 py-3 text-sm text-[#A8B0BE] placeholder:text-[#3A4454] focus:outline-none focus:border-[rgba(200,205,214,0.3)] transition-colors resize-none"
              />
            </div>
            <button className="mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C8CDD6] to-[#A8B0BE] py-4 text-sm font-bold text-[#050C1A] shadow-lg hover:-translate-y-0.5 transition-all duration-200">
              Send message <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-center text-xs text-[#3A4454]">
              We respect your privacy. No spam, ever.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
