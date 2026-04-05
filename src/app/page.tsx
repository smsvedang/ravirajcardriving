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
import { getSiteSettings, getTestimonials } from "@/lib/content";

export const revalidate = 0;

export default async function Home() {
  const [siteSettings, testimonials] = await Promise.all([
    getSiteSettings(),
    getTestimonials(),
  ]);

  return (
    <main className="bg-white">
      <PriceNotice settings={siteSettings} />
      <HeroSection settings={siteSettings} />
      <WhyChooseUs settings={siteSettings} />
      <VideoSection settings={siteSettings} />
      <PricingSection settings={siteSettings} />
      <TestimonialsSection
        title="What Students Say"
        subtitle="Trusted by hundreds of happy learners"
        testimonials={testimonials}
      />
      <LocationSection settings={siteSettings} />
      <CTASection settings={siteSettings} />
      <FloatingWhatsApp
        phone={siteSettings.phone}
        whatsappMessage={siteSettings.whatsappMessage}
      />
      <Footer
        designerName={siteSettings.footerCreditName}
        phone={siteSettings.phone}
        whatsappMessage={siteSettings.whatsappMessage}
        address={siteSettings.address}
        socialLinks={siteSettings.socialLinks}
      />
    </main>
  );
}
