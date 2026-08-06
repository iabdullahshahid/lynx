import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/landing/AboutSection";
import { UseCasesSection } from "@/components/landing/UseCasesSection";
import { ContactSection } from "@/components/landing/ContactSection";
import { SiteFooter } from "@/components/landing/SiteFooter";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <AboutSection />
      <UseCasesSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
