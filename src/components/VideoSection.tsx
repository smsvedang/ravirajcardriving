import type { SiteSettings } from "@/lib/content-schema";

type VideoSectionProps = {
  settings: SiteSettings;
};

export default function VideoSection({ settings }: VideoSectionProps) {
  return (
    <section className="w-full py-16 md:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            {settings.videoTitle}
          </h2>
          <p className="text-lg text-gray-700">
            {settings.videoSubtitle}
          </p>
        </div>
        
        <div className="flex justify-center">
          <div className="w-full max-w-2xl bg-black rounded-xl overflow-hidden">
            <iframe
              className="w-full aspect-video"
              src={settings.videoUrl}
              title={settings.videoTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        <div className="mt-8 text-center text-gray-600">
          <p>{settings.videoCaption}</p>
        </div>
      </div>
    </section>
  );
}
