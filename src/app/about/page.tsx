import { Metadata } from "next";
import { Navigation } from "@/components/Navigation";
import { AboutContent } from "@/components/AboutContent";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about Manujan Suryawanshi — XR Designer, Game Designer, and 3D Generalist.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-1 pt-20">
        <AboutContent />
      </main>
      <Footer />
    </div>
  );
}