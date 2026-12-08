import { Metadata } from "next";
import { Navigation } from "@/components/Navigation";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Manujan Suryawanshi for XR, game design, and 3D projects.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-1 pt-20">
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}