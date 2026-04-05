import type { SiteSettings } from "@/lib/content-schema";
import { createWhatsAppLink } from "@/lib/format";

type PricingSectionProps = {
  settings: SiteSettings;
};

export default function PricingSection({ settings }: PricingSectionProps) {
  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            {settings.pricingTitle}
          </h2>
          <p className="text-lg text-gray-700">
            {settings.pricingSubtitle}
          </p>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-md bg-gradient-to-b from-primary to-yellow-300 rounded-2xl p-8 border-4 border-black shadow-xl">
            <div className="text-center">
              <h3 className="text-3xl font-black mb-2">
                {settings.pricingPackageName}
              </h3>
              <div className="text-6xl font-black my-4">
                {settings.currency}
                {settings.price}
              </div>
              <p className="text-lg font-bold mb-4">
                {settings.pricingDescription}
              </p>
              
              <div className="bg-white rounded-xl p-4 mb-6 space-y-3 text-black text-left font-semibold">
                {settings.features.map((feature) => (
                  <div key={feature.title} className="flex items-center">
                    <span className="text-2xl mr-2">✓</span>
                    <span>{feature.title}</span>
                  </div>
                ))}
              </div>

              <a
                href={createWhatsAppLink(
                  settings.phone,
                  settings.whatsappMessage,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full text-lg"
              >
                Enroll Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
