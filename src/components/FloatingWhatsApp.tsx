import { createWhatsAppLink } from "@/lib/format";

type FloatingWhatsAppProps = {
  phone: string;
  whatsappMessage: string;
};

export default function FloatingWhatsApp({
  phone,
  whatsappMessage,
}: FloatingWhatsAppProps) {
  return (
    <a
      href={createWhatsAppLink(phone, whatsappMessage)}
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
