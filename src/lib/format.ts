export function createWhatsAppLink(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function formatPhone(phone: string) {
  if (!phone) {
    return "";
  }

  if (phone.startsWith("91") && phone.length === 12) {
    return `+${phone.slice(0, 2)} ${phone.slice(2)}`;
  }

  return phone.startsWith("+") ? phone : `+${phone}`;
}

export function splitAddress(address: string) {
  return address
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}
