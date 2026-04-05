'use client';

export default function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-b from-primary to-yellow-300 text-black py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-black leading-tight">
            Learn Car Driving in 10 Days
          </h1>
          <p className="text-lg md:text-2xl font-semibold">
            🚗 Affordable • Practical • Professional Training
          </p>
          <div className="text-5xl md:text-6xl font-black">
            Starting ₹2500
          </div>
          <p className="text-base md:text-lg max-w-2xl mx-auto">
            Get trained by experienced instructors with hands-on road practice. Start your driving journey today!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="https://wa.me/919755777002?text=Hi%20I%20want%20to%20learn%20driving"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg md:text-xl"
            >
              📱 Start on WhatsApp
            </a>
            <a
              href="tel:919755777002"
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
