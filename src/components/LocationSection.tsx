'use client';

export default function LocationSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            📍 Find Us
          </h2>
          <p className="text-lg text-gray-700">
            Located right in your neighborhood
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-center mb-8">
          <div className="space-y-4">
            <div className="bg-gray-50 p-6 rounded-xl border-2 border-primary">
              <h3 className="text-2xl font-bold mb-3">📍 Address</h3>
              <p className="text-lg">
                Choudhary Colony<br />
                Manasa, Dist-Neemuch<br />
                M.P., 458110<br />
                India
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl border-2 border-primary">
              <h3 className="text-2xl font-bold mb-3">📞 Contact</h3>
              <p className="text-lg mb-2">
                <span className="font-semibold">WhatsApp:</span> +91 9755777002
              </p>
              <p className="text-lg">
                <span className="font-semibold">Call:</span> +91 9755777002
              </p>
            </div>
          </div>

          <div className="bg-gray-200 rounded-xl overflow-hidden h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3642.1850869200507!2d76.40001431492267!3d24.183333970490713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396f5d2e8e8e8e8d%3A0x8e8e8e8e8e8e8e8e!2sManasa%2C%20Neemuch%2C%20Madhya%20Pradesh%20458110!5e0!3m2!1sen!2sin!4v1234567890"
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
