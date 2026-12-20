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

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 18);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuToggleRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = document.getElementById("fullscreen-navigation");
      const focusable = [
        menuToggleRef.current,
        ...(dialog
          ? Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
          : []),
      ].filter((element): element is HTMLElement => element !== null);
      if (focusable.length < 2) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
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
      menuToggleRef.current?.focus();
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
            <span className="menu-toggle__icon" aria-hidden="true">
              <Menu
                className={"menu-toggle__glyph" + (menuOpen ? "" : " menu-toggle__glyph--visible")}
                size={19}
                strokeWidth={1.5}
              />
              <X
                className={"menu-toggle__glyph" + (menuOpen ? " menu-toggle__glyph--visible" : "")}
                size={19}
                strokeWidth={1.5}
              />
            </span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="full-nav" id="fullscreen-navigation" role="dialog" aria-modal="true" aria-label="Navegação do website">
          <div className="full-nav__grain" aria-hidden="true" />
          <div className="full-nav__top">
            <BrandLockup />
            <span className="full-nav__top-note">Cabeleireiro e estética, Caldas de São Jorge</span>
          </div>
          <div className="full-nav__layout">
            <div className="full-nav__main">
              <span className="full-nav__eyebrow"><i /> Explora o nosso espaço</span>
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
              <span className="full-nav__aside-kicker">Um momento só teu</span>
              <p>Há espaço para cuidar de ti.</p>
              <WhatsAppLink className="full-nav__booking" onClick={closeMenu} showArrow={false}>
                Marcar uma visita <ArrowDownRight size={18} strokeWidth={1.5} />
              </WhatsAppLink>
              <div className="full-nav__aside-bottom">
                <a href={business.socials.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" onClick={closeMenu}>
                  <Instagram size={17} strokeWidth={1.5} /> Instagram
                </a>
                <span>Caldas de São Jorge, Portugal</span>
              </div>
            </aside>
          </div>
          <div className="full-nav__footer">
            <span>Andreia Barroqueiro</span><span>Beleza com intenção</span><span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      ) : null}
    </header>
  );
}
