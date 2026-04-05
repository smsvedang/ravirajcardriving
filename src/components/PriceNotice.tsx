import type { SiteSettings } from "@/lib/content-schema";

type PriceNoticeProps = {
  settings: SiteSettings;
};

export default function PriceNotice({ settings }: PriceNoticeProps) {
  if (!settings.priceNoticeEnabled) {
    return null;
  }

  return (
    <section className="w-full bg-red-500 text-white py-3 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm md:text-base font-semibold">
          ⚠️ <span className="font-black">Price Update:</span>{" "}
          {settings.priceNoticeText}
        </p>
      </div>
    </section>
  );
}
