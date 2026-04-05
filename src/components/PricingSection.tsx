'use client';

export default function PricingSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-700">
            One plan. That's all you need.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-md bg-gradient-to-b from-primary to-yellow-300 rounded-2xl p-8 border-4 border-black shadow-xl">
            <div className="text-center">
              <h3 className="text-3xl font-black mb-2">COMPLETE PACKAGE</h3>
              <div className="text-6xl font-black my-4">₹3000</div>
              <p className="text-lg font-bold mb-4">All-Inclusive Package</p>
              
              <div className="bg-white rounded-xl p-4 mb-6 space-y-3 text-black text-left font-semibold">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">✓</span>
                  <span>10 Days Training</span>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl mr-2">✓</span>
                  <span>Real Road Practice</span>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl mr-2">✓</span>
                  <span>Experienced Trainer</span>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl mr-2">✓</span>
                  <span>Flexible Timings</span>
                </div>
              </div>

              <a
                href="https://wa.me/919755777002?text=Hi%20I%20want%20to%20know%20more%20about%20the%20course"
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
