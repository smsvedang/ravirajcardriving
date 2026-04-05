import type { SiteSettings } from "@/lib/content-schema";
import { createWhatsAppLink, formatPhone } from "@/lib/format";

type CTASectionProps = {
  settings: SiteSettings;
};

export default function CTASection({ settings }: CTASectionProps) {
  return (
    <section className="w-full py-16 md:py-24 bg-gradient-to-r from-black to-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-black mb-6">
          {settings.ctaTitle}
        </h2>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          {settings.ctaSubtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={createWhatsAppLink(
              settings.phone,
              settings.whatsappMessage,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-lg md:text-xl"
          >
            💬 Message on WhatsApp
          </a>
          <a
            href={`tel:${settings.phone}`}
            className="bg-primary text-black font-bold py-3 px-6 rounded-lg hover:bg-yellow-400 transition-all text-lg md:text-xl"
          >
            ☎️ Call {formatPhone(settings.phone)}
          </a>
        </div>
      </div>
    </section>
  );
}
