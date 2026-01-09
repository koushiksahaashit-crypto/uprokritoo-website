import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LocalTrustSection from "@/components/LocalTrustSection";
import Services from "@/components/Services";
import FeaturedProducts from "@/components/FeaturedProducts";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <LocalTrustSection />
      <Services />
      <FeaturedProducts />
      <TrustSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
