import Header from "./components/Header";
import Hero from "./components/Hero";
import CollectionsSection from "./components/CollectionsSection";
import HighlightSection from "./components/HighlightSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f0ece4] text-zinc-900">
      <main className="flex min-h-screen flex-col">
        <Header />
        <Hero />
        <CollectionsSection />
        <HighlightSection />
        <Footer />
      </main>
    </div>
  );
}

