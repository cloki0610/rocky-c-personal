import HeroSection from "./components/home/HeroSection";
import AboutSection from "./components/home/AboutSection";
import ContactSection from "./components/home/ContactSection";

export default function Home() {
  return (
    <div className="h-[calc(100vh-6rem)] w-full overflow-y-auto bg-cream text-ink">
      <main>
        <HeroSection />
        <AboutSection />
      </main>
      <ContactSection />
    </div>
  );
}
