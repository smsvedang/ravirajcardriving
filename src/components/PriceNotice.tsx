'use client';

export default function PriceNotice() {
  return (
    <section className="w-full bg-red-500 text-white py-3 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm md:text-base font-semibold">
          ⚠️ <span className="font-black">Price Update:</span> Due to international fuel price increases (crude oil crisis), our fees have been raised to <span className="font-black">₹3000</span> from ₹2500. We appreciate your understanding.
        </p>
      </div>
    </section>
  );
}
