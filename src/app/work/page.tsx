import { Metadata } from "next";
import { Navigation } from "@/components/Navigation";
import { WorkListing } from "@/components/WorkListing";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Work",
  description: "Explore projects by Manujan Suryawanshi — XR experiences, games, simulations, and 3D art.",
};

export default function WorkPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-1 pt-20">
        <WorkListing />
      </main>
      <Footer />
    </div>
  );
}