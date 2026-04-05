import type { SiteSettings } from "@/lib/content-schema";
import { formatPhone, splitAddress } from "@/lib/format";

type LocationSectionProps = {
  settings: SiteSettings;
};

export default function LocationSection({ settings }: LocationSectionProps) {
  const addressParts = splitAddress(settings.address);

  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            📍 {settings.locationTitle}
          </h2>
          <p className="text-lg text-gray-700">
            {settings.locationSubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-center mb-8">
          <div className="space-y-4">
            <div className="bg-gray-50 p-6 rounded-xl border-2 border-primary">
              <h3 className="text-2xl font-bold mb-3">📍 Address</h3>
              <p className="text-lg">
                {addressParts.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl border-2 border-primary">
              <h3 className="text-2xl font-bold mb-3">📞 Contact</h3>
              <p className="text-lg mb-2">
                <span className="font-semibold">WhatsApp:</span>{" "}
                {formatPhone(settings.phone)}
              </p>
              <p className="text-lg">
                <span className="font-semibold">Call:</span>{" "}
                {formatPhone(settings.phone)}
              </p>
            </div>
          </div>

          <div className="bg-gray-200 rounded-xl overflow-hidden h-96">
            <iframe
              src={settings.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
