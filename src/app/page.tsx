import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { ThreeDViewer } from "@/components/ThreeDViewer";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-1" id="main-content">
        <Hero />
        <Work />
        <About />
        <Skills />
        <ThreeDViewer />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}