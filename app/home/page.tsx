import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import DemoSection from "@/components/sections/DemoSection";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import FloatingChat from "@/components/ui/FloatingChat";

export default function HomePage() {
  return (
    <>
      {/* Navigasi */}
      <Navbar />

      {/* Konten Utama */}
      <main>
        {/* Hero - Bagian pembuka dengan CTA utama */}
        <Hero />

        {/* Fitur - Daftar fitur unggulan */}
        <Features />

        {/* Demo - Simulasi chat langsung */}
        <DemoSection />

        {/* Cara Kerja - Langkah-langkah mudah */}
        <HowItWorks />

        {/* Testimoni - Bukti dari pengguna */}
        <Testimonials />

        {/* CTA - Ajakan terakhir */}
        <CTA />
      </main>

      {/* Floating Chat Button */}
      <FloatingChat />

      {/* Footer */}
      <Footer />
    </>
  );
}
