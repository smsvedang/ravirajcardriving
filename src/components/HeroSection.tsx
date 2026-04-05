import type { SiteSettings } from "@/lib/content-schema";
import { createWhatsAppLink } from "@/lib/format";

type HeroSectionProps = {
  settings: SiteSettings;
};

export default function HeroSection({ settings }: HeroSectionProps) {
  return (
    <section className="w-full bg-gradient-to-b from-primary to-yellow-300 text-black py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-black leading-tight">
            {settings.heroTitle}
          </h1>
          <p className="text-lg md:text-2xl font-semibold">
            {settings.heroSubtitle}
          </p>
          <div className="text-5xl md:text-6xl font-black">
            Starting {settings.currency}
            {settings.price}
          </div>
          <p className="text-base md:text-lg max-w-2xl mx-auto">
            {settings.heroDescription}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href={createWhatsAppLink(
                settings.phone,
                settings.whatsappMessage,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg md:text-xl"
            >
              📱 Start on WhatsApp
            </a>
            <a
              href={`tel:${settings.phone}`}
              className="btn-secondary text-lg md:text-xl"
            >
              ☎️ Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
