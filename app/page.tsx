import JsonLd from "./components/JsonLd";
import HeroSection from "./components/home/HeroSection";
import AboutSection from "./components/home/AboutSection";
import ContactSection from "./components/home/ContactSection";
import {
  pageMetadata,
  siteDescription,
  websiteStructuredData,
} from "./utils/seo";

export const metadata = pageMetadata({
  description: siteDescription,
  path: "/",
});

export default function Home() {
  return (
    <div className="h-[calc(100vh-6rem)] w-full overflow-y-auto bg-cream text-ink">
      <JsonLd data={websiteStructuredData} />
      <main>
        <HeroSection />
        <AboutSection />
      </main>
      <ContactSection />
    </div>
  );
}
