export default function FooterSection() {
  const links = {
    LEARN: ["Courses", "Books", "Free Training", "Blog"],
    "WORK WITH ROBERT": ["1-on-1 Coaching", "Team Consulting", "Speaking", "R.I.S.E. Program"],
    CONNECT: ["YouTube", "Instagram", "LinkedIn", "Podcast"],
  };

  return (
    <footer className="bg-[#030810] border-t border-[rgba(200,205,214,0.06)] py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col gap-12">
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4 max-w-xs">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#A8B0BE] to-[#6B7585]">
                <span className="font-black text-sm text-[#050C1A] tracking-tight">RLW</span>
              </div>
              <span className="font-bold text-[#F4F5F7] text-sm">RLW Realty Group</span>
            </div>
            <p className="text-sm text-[#3A4454] leading-relaxed">
              Founded by Robert L. Wagner. Built to help real estate agents grow
              in business, leadership, and purpose through AI Advantage Academy
              and the SE7EN system.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16 flex-wrap">
            {Object.entries(links).map(([section, items]) => (
              <div key={section} className="flex flex-col gap-4">
                <span className="text-xs font-semibold text-[#3A4454] tracking-widest uppercase">
                  {section}
                </span>
                {items.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-sm text-[#6B7585] hover:text-[#A8B0BE] transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="h-px bg-[rgba(200,205,214,0.06)]" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-xs text-[#3A4454]">
            © 2026 RLW Realty Group · SE7EN University. All rights reserved.
          </span>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Disclaimer"].map((l) => (
              <a key={l} href="#" className="text-xs text-[#3A4454] hover:text-[#6B7585] transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
