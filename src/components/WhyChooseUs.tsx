'use client';

export default function WhyChooseUs() {
  const features = [
    {
      icon: "⏱️",
      title: "10 Days Training",
      desc: "Complete basic to intermediate driving skills in just 10 days"
    },
    {
      icon: "🛣️",
      title: "Real Road Practice",
      desc: "Actual road training with hands-on experience"
    },
    {
      icon: "⏰",
      title: "Flexible Timings",
      desc: "Classes scheduled according to your convenience"
    },
    {
      icon: "👨‍🏫",
      title: "Experienced Trainer",
      desc: "Professional instructor with years of teaching experience"
    },
    {
      icon: "💰",
      title: "Affordable Fees",
      desc: "Best pricing in the area for quality training"
    },
    {
      icon: "📊",
      title: "High Success Rate",
      desc: "Most of our students pass on their first attempt"
    }
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Why Choose Raviraj?
          </h2>
          <p className="text-lg text-gray-700">
            We provide the best car driving training in the region
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl border-2 border-primary hover:shadow-lg transition-all"
            >
              <div className="text-5xl mb-3">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-700">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
