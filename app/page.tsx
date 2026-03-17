import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ExpertiseSection from "./components/ExpertiseSection";
import FromEarthSection from "./components/FromEarthSection";
import HeritageSection from "./components/HeritageSection";
import PartnershipsSection from "./components/PartnershipsSection";

export default function Home() {
  return (
    <>
      <HeroSection
        backgroundImage="/images/hero-home.jpg"
        title={"Royal Porcelain\nCrafted for the moments that matter"}
        ctaText="Discover now"
        ctaHref="/about"
      />
      <AboutSection />
      <ExpertiseSection />
      <FromEarthSection />
      <HeritageSection />
      <PartnershipsSection />
    </>
  );
}
