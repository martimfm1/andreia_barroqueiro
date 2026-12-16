import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/business";

export function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar Andreia Barroqueiro pelo WhatsApp"
    >
      <MessageCircle size={22} strokeWidth={1.8} aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
