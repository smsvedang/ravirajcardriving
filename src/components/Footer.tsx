import type { SocialLink } from "@/lib/content-schema";
import { createWhatsAppLink, formatPhone, splitAddress } from "@/lib/format";

type FooterProps = {
  designerName?: string;
  phone: string;
  whatsappMessage: string;
  address: string;
  socialLinks: SocialLink[];
};

export default function Footer({
  designerName = "Vedang Soni",
  phone,
  whatsappMessage,
  address,
  socialLinks,
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const addressParts = splitAddress(address);

  return (
    <footer className="w-full bg-black text-white py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-6 mb-6 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold mb-2">Raviraj Driving School</h3>
            <p className="text-gray-400">Professional car driving training in Manasa, Neemuch</p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-2">Contact</h3>
            <p className="text-gray-400">
              <a href={`tel:${phone}`} className="hover:text-primary transition">
                📞 {formatPhone(phone)}
              </a>
            </p>
            <p className="text-gray-400">
              <a
                href={createWhatsAppLink(phone, whatsappMessage)}
                className="hover:text-primary transition"
              >
                💬 WhatsApp Chat
              </a>
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-2">Location</h3>
            <p className="text-gray-400 text-sm">
              {addressParts.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-2">Socials</h3>
            <div className="space-y-2 text-gray-400">
              {socialLinks.map((social) => (
                <p key={`${social.label}-${social.url}`}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition"
                  >
                    {social.label}
                  </a>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          <p className="mb-2">
            © {currentYear} Raviraj Car Driving School. All rights reserved.
          </p>
          <p className="text-xs">
            Designed by <span className="text-primary font-semibold">{designerName}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
