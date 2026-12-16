import { Instagram, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { BrandLockup } from "@/components/brand-lockup";
import { business } from "@/lib/business";
import { WhatsAppLink } from "@/components/whatsapp-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <BrandLockup variant="footer" />
          <p>Um espaço dedicado à beleza, ao cuidado e à atenção aos detalhes.</p>
        </div>
        <div className="site-footer__column">
          <span className="footer-label">Explorar</span>
          <Link href="/#servicos">Serviços</Link>
          <Link href="/#equipa">A equipa</Link>
          <Link href="/#galeria">Galeria</Link>
          <Link href="/#contactos">Contactos</Link>
        </div>
        <div className="site-footer__column">
          <span className="footer-label">Visita-nos</span>
          <a href={business.mapUrl} target="_blank" rel="noopener noreferrer">
            <MapPin size={15} aria-hidden="true" /><span>{business.address.locality}</span>
          </a>
          <a href={business.phoneHref}>
            <Phone size={15} aria-hidden="true" /><span>{business.phoneDisplay}</span>
          </a>
          <a href={business.socials.instagram.url} target="_blank" rel="noopener noreferrer">
            <Instagram size={15} aria-hidden="true" /><span>Instagram</span>
          </a>
          <WhatsAppLink className="footer-whatsapp" showArrow={false}>WhatsApp</WhatsAppLink>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} {business.fullName}. Todos os direitos reservados.</span>
        <div>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/cookies">Cookies</Link>
        </div>
        <span className="footer-credit">Feito com cuidado.</span>
      </div>
    </footer>
  );
}
