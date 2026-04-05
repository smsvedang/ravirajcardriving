import type { SiteSettings } from "@/lib/content-schema";

type WhyChooseUsProps = {
  settings: SiteSettings;
};

export default function WhyChooseUs({ settings }: WhyChooseUsProps) {
  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            {settings.whyChooseTitle}
          </h2>
          <p className="text-lg text-gray-700">
            {settings.whyChooseSubtitle}
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {settings.features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl border-2 border-primary hover:shadow-lg transition-all"
            >
              <div className="text-5xl mb-3">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-700">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
