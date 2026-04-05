'use client';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Rahul Singh",
      text: "Amazing training! Learned so much in just 10 days. The trainer is very patient and professional.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      text: "Best decision ever. The practical training was excellent and helped me gain confidence on the road.",
      rating: 5
    },
    {
      name: "Amit Kumar",
      text: "Great experience. Flexible timings and affordable pricing. Highly recommended!",
      rating: 5
    }
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            What Students Say
          </h2>
          <p className="text-lg text-gray-700">
            Trusted by hundreds of happy learners
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl border-2 border-primary shadow-md"
            >
              <div className="flex items-center gap-2 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-2xl">⭐</span>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
              <p className="font-bold">— {testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
