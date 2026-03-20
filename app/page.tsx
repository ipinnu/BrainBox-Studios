import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import PhilosophySection from "./components/PhilosophySection";
import OffersSection from "./components/OffersSection";
import CapabilitiesSection from "./components/CapabilitiesSection";
import BusinessModelSection from "./components/BusinessModelSection";
import ShowcaseSection from "./components/ShowcaseSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <PhilosophySection />
        <OffersSection />
        <CapabilitiesSection />
        <BusinessModelSection />
        <ShowcaseSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
