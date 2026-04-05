import HeroSection from "@/components/HeroSection";
import PriceNotice from "@/components/PriceNotice";
import WhyChooseUs from "@/components/WhyChooseUs";
import VideoSection from "@/components/VideoSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import LocationSection from "@/components/LocationSection";
import CTASection from "@/components/CTASection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-white">
      <PriceNotice />
      <HeroSection />
      <WhyChooseUs />
      <VideoSection />
      <PricingSection />
      <TestimonialsSection />
      <LocationSection />
      <CTASection />
      <FloatingWhatsApp />
      <Footer />
    </main>
  );
}
