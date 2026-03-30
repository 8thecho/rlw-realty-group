import NavSection from "@/components/sections/NavSection";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import CoursesSection from "@/components/sections/CoursesSection";
import BooksSection from "@/components/sections/BooksSection";
import AboutSection from "@/components/sections/AboutSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <div className="bg-[#050C1A] min-h-screen">
      <NavSection />
      <HeroSection />
      <ServicesSection />
      <CoursesSection />
      <BooksSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}
