'use client';

export default function VideoSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Watch Our Training
          </h2>
          <p className="text-lg text-gray-700">
            See what our students are learning
          </p>
        </div>
        
        <div className="flex justify-center">
          <div className="w-full max-w-2xl bg-black rounded-xl overflow-hidden">
            <iframe
              className="w-full aspect-video"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Driving Training Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        <div className="mt-8 text-center text-gray-600">
          <p>Consider embedding an actual driving lesson or review video here</p>
        </div>
      </div>
    </section>
  );
}
