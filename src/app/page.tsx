import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-1" id="main-content">
        <Hero />
        <FeaturedWork />
      </main>
      <Footer />
    </div>
  );
}