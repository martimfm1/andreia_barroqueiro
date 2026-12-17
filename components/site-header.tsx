"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Instagram, Menu, X } from "lucide-react";
import { BrandLockup } from "@/components/brand-lockup";
import { business } from "@/lib/business";
import { WhatsAppLink } from "@/components/whatsapp-link";

const navigation = [
  { href: "#inicio", label: "Início", detail: "O espaço" },
  { href: "#introducao", label: "Filosofia", detail: "A nossa essência" },
  { href: "#servicos", label: "Serviços", detail: "Cabelo & estética" },
  { href: "#equipa", label: "Equipa", detail: "Quem cuida de ti" },
  { href: "#galeria", label: "Galeria", detail: "Um olhar mais próximo" },
  { href: "#contactos", label: "Contactos", detail: "Estamos por aqui" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 18);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    menuCloseRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = document.getElementById("fullscreen-navigation");
      const focusable = dialog?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      previouslyFocused?.focus();
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={"site-header" + (scrolled ? " site-header--scrolled" : "")}>
      <div className="site-header__inner">
        <BrandLockup />
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.slice(0, 5).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="site-header__actions">
          <WhatsAppLink className="button button--dark header-cta">Marcar agora</WhatsAppLink>
          <button
            ref={menuToggleRef}
            className={"menu-toggle" + (menuOpen ? " menu-toggle--open" : "")}
            type="button"
            aria-label={menuOpen ? "Fechar navegação" : "Abrir navegação"}
            aria-expanded={menuOpen}
            aria-controls="fullscreen-navigation"
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span className="menu-toggle__label">{menuOpen ? "Fechar" : "Menu"}</span>
            {menuOpen ? <X size={19} strokeWidth={1.5} /> : <Menu size={19} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="full-nav" id="fullscreen-navigation" role="dialog" aria-modal="true" aria-label="Navegação do website">
          <div className="full-nav__grain" aria-hidden="true" />
          <div className="full-nav__top">
            <BrandLockup />
            <span className="full-nav__top-note">CABELEIREIRO & ESTÉTICA · CALDAS DE SÃO JORGE</span>
            <button ref={menuCloseRef} className="full-nav__close" type="button" onClick={closeMenu} aria-label="Fechar menu">
              <span>Fechar</span><X size={20} strokeWidth={1.5} />
            </button>
          </div>
          <div className="full-nav__layout">
            <div className="full-nav__main">
              <span className="full-nav__eyebrow"><i /> EXPLORA O NOSSO ESPAÇO</span>
              <nav className="full-nav__links" aria-label="Navegação principal">
                {navigation.map((item, index) => (
                  <a className="full-nav__link" href={item.href} key={item.href} onClick={closeMenu}
                    style={{ "--nav-index": index } as React.CSSProperties}>
                    <span className="full-nav__number">0{index + 1}</span>
                    <span className="full-nav__link-label">{item.label}</span>
                    <span className="full-nav__detail">{item.detail}</span>
                    <ArrowUpRight className="full-nav__arrow" size={22} strokeWidth={1.3} />
                  </a>
                ))}
              </nav>
            </div>
            <aside className="full-nav__aside">
              <div className="full-nav__monogram" aria-hidden="true">AB</div>
              <span className="full-nav__aside-kicker">UM MOMENTO SÓ TEU</span>
              <p>Há espaço para cuidar de ti.</p>
              <WhatsAppLink className="full-nav__booking" onClick={closeMenu} showArrow={false}>
                Marcar uma visita <ArrowDownRight size={18} strokeWidth={1.5} />
              </WhatsAppLink>
              <div className="full-nav__aside-bottom">
                <a href={business.socials.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" onClick={closeMenu}>
                  <Instagram size={17} strokeWidth={1.5} /> Instagram
                </a>
                <span>CALDAS DE SÃO JORGE · PORTUGAL</span>
              </div>
            </aside>
          </div>
          <div className="full-nav__footer">
            <span>ANDREIA BARROQUEIRO</span><span>BELEZA COM INTENÇÃO</span><span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      ) : null}
    </header>
  );
}
