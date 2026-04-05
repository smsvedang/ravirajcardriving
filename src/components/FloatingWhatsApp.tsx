'use client';

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919755777002?text=Hi%20I%20want%20to%20learn%20driving"
      target="_blank"
      rel="noopener noreferrer"
      className="sticky-whatsapp"
      title="Chat with us on WhatsApp"
    >
      <button className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg text-3xl transition-all transform hover:scale-110 active:scale-95">
        💬
      </button>
    </a>
  );
}
