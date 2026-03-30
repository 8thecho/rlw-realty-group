"use client";
import { useState } from "react";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/navbar";

const navItems = [
  { name: "Coaching", link: "#coaching" },
  { name: "SE7EN University", link: "#se7en" },
  { name: "AI Advantage", link: "#ai-advantage" },
  { name: "Books", link: "#books" },
  { name: "About", link: "#about" },
  { name: "Contact", link: "#contact" },
];

export default function NavSection() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <Navbar>
      <NavBody>
        <NavbarLogo />
        <NavItems items={navItems} />
        <div className="flex items-center gap-3">
          <NavbarButton variant="secondary">Sign in</NavbarButton>
          <NavbarButton variant="primary" href="#contact">
            Book a Call
          </NavbarButton>
        </div>
      </NavBody>

      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>
        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          {navItems.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-[#A8B0BE] hover:text-[#F4F5F7] text-base transition-colors"
            >
              {item.name}
            </a>
          ))}
          <NavbarButton
            variant="primary"
            className="w-full mt-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Book a Call
          </NavbarButton>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
