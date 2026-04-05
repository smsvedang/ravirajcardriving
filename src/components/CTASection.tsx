'use client';

export default function CTASection() {
  return (
    <section className="w-full py-16 md:py-24 bg-gradient-to-r from-black to-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-black mb-6">
          Ready to Learn Driving?
        </h2>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Don't wait! Start your 10-day driving course today. Join hundreds of satisfied students.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/919755777002?text=Hi%20I%20want%20to%20learn%20driving"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-lg md:text-xl"
          >
            💬 Message on WhatsApp
          </a>
          <a
            href="tel:919755777002"
            className="bg-primary text-black font-bold py-3 px-6 rounded-lg hover:bg-yellow-400 transition-all text-lg md:text-xl"
          >
            ☎️ Call +91 9755777002
          </a>
        </div>
      </div>
    </section>
  );
}
