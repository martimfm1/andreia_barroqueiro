import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowUpRight,
  Instagram,
  MapPin,
  Phone,
} from "lucide-react";
import Image from "next/image";
import { BrandMonogram } from "@/components/brand-monogram";
import { BrandLockup } from "@/components/brand-lockup";
import { Gallery } from "@/components/gallery";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { business } from "@/lib/business";
import { getLocalBusinessSchema } from "@/lib/seo";

const localBusinessSchema = getLocalBusinessSchema();
const content = business.homepage;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <section className="hero section-shell" id="inicio">
        <div className="hero__copy">
          <div className="eyebrow hero__eyebrow">
            <span aria-hidden="true" />
            {content.hero.location}
          </div>
          <h1>{content.hero.titleStart} <em>{content.hero.titleEmphasis}</em></h1>
          <p className="hero__description">{business.description}</p>
          <div className="hero__actions">
            <WhatsAppLink className="button button--dark">Marcar agora</WhatsAppLink>
            <a className="button button--outline" href="#servicos">
              Descobrir serviços
              <ArrowDown size={16} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>
          <div className="hero__footnote">
            <span className="hero__footnote-line" />
            <span>{content.hero.note}</span>
          </div>
        </div>

        <div className="hero-art" role="img" aria-label="Composição gráfica da identidade do salão">
          <div className="hero-art__frame">
            <div className="hero-art__wash" />
            <div className="hero-art__content">
              <span className="hero-art__top">{content.hero.artTop}</span>
              {business.brand.logoSrc ? (
                <Image src={business.brand.logoSrc} alt={business.brand.logoAlt} width={500} height={500} priority className="hero-art__logo" />
              ) : <BrandMonogram className="hero-art__monogram" />}
              <p>{content.hero.artPhrase}</p>
              <span className="hero-art__bottom">{content.hero.artBottom}</span>
            </div>
            <span className="hero-art__side-note">ANDREIA BARROQUEIRO</span>
          </div>
          <div className="hero-art__caption">
            <span>01 — IDENTIDADE</span>
            <span>{content.hero.artCaption}</span>
          </div>
        </div>

        <a className="hero__scroll" href="#introducao" aria-label="Descer para a introdução">
          <span>Desliza para descobrir</span>
          <ArrowDown size={15} aria-hidden="true" />
        </a>
      </section>

      <section className="intro-section section-shell" id="introducao">
        <div className="intro-section__mark">
          <span className="eyebrow"><span aria-hidden="true" /> UM ESPAÇO DEDICADO A TI</span>
          <BrandMonogram className="brand-monogram" />
          <span className="intro-section__rule" />
          <span className="intro-section__small">Cuidado pessoal, sem pressa.</span>
        </div>
        <div className="intro-section__content">
          <SectionHeading
            eyebrow={content.introduction.eyebrow}
            title={content.introduction.title}
            description={content.introduction.description}
          />
          <a className="text-link" href="#equipa">
            {content.introduction.link} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="services-section section-shell section-shell--wide" id="servicos">
        <div className="section-topline">
          <SectionHeading
            eyebrow={content.services.eyebrow}
            title={content.services.title}
            description={content.services.description}
            number="01 — 02"
          />
          <span className="section-side-note">SERVIÇOS & ESPECIALIDADES</span>
        </div>
        <div className="services-grid">
          {business.serviceGroups.filter((group) => group.visible).map((group) => (
            <ServiceCard group={group} key={group.id} />
          ))}
        </div>
        <p className="section-footnote">{content.services.note}</p>
      </section>

      <section className="team-section section-shell section-shell--wide" id="equipa">
        <div className="team-section__intro">
          <SectionHeading
            eyebrow={content.team.eyebrow}
            title={content.team.title}
            description={content.team.description}
          />
        </div>
        <div className="team-grid">
          {business.team.filter((member) => member.visible).map((member, index) => (
            <article className="team-card" key={member.name}>
              <div className="team-card__visual">
                {member.photoSrc ? (
                  <Image
                    src={member.photoSrc}
                    alt={member.photoAlt}
                    fill
                    sizes="(max-width: 620px) 90vw, 45vw"
                    className="team-card__photo"
                  />
                ) : (
                  <>
                    <span className="team-card__number">0{index + 1}</span>
                    <span className="team-card__visual-text">
                      {member.visualLabel}
                    </span>
                    <span className="team-card__visual-caption">Fotografia oficial a adicionar</span>
                  </>
                )}
              </div>
              <div className="team-card__body">
                <div>
                  <span className="eyebrow"><span aria-hidden="true" /> {member.role}</span>
                  <h3>{member.name}</h3>
                  <p>{member.description}</p>
                </div>
                <a
                  className="team-card__instagram"
                  href={member.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"Instagram de " + member.name + " " + member.instagram}
                >
                  <Instagram size={17} aria-hidden="true" />
                  {member.instagram}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="gallery-section section-shell section-shell--wide" id="galeria">
        <div className="section-topline">
          <SectionHeading
            eyebrow={content.gallery.eyebrow}
            title={content.gallery.title}
            description={content.gallery.description}
          />
          <span className="section-side-note">GALERIA</span>
        </div>
        <Gallery items={business.gallery} />
        <p className="section-footnote">{content.gallery.note}</p>
      </section>

      <section className="experience-section section-shell">
        <div className="experience-section__frame">
          <div className="experience-section__copy">
            <span className="eyebrow"><span aria-hidden="true" /> {content.experience.eyebrow}</span>
            <h2>{content.experience.titleStart} <em>{content.experience.titleEmphasis}</em> {content.experience.titleEnd}</h2>
            <p>{content.experience.description}</p>
            <WhatsAppLink className="text-link">
              {content.experience.link} <ArrowUpRight size={17} aria-hidden="true" />
            </WhatsAppLink>
          </div>
          <div className="experience-section__ornament" aria-hidden="true">
            <span className="experience-section__circle" />
            <span className="experience-section__stroke" />
            <span className="experience-section__word">cuidado</span>
            <span className="experience-section__small">BELEZA COM INTENÇÃO</span>
          </div>
        </div>
      </section>

      <section className="contact-section section-shell section-shell--wide" id="contactos">
        <div className="contact-section__heading">
          <SectionHeading
            eyebrow={content.contact.eyebrow}
            title={content.contact.title}
            description={content.contact.description}
          />
          <WhatsAppLink className="button button--dark contact-main-cta">
            Falar pelo WhatsApp
          </WhatsAppLink>
        </div>

        <div className="contact-grid">
          <div className="contact-card contact-card--address">
            <span className="contact-card__index">01 / LOCALIZAÇÃO</span>
            <MapPin size={22} strokeWidth={1.4} aria-hidden="true" />
            <h3>{content.contact.locationTitle}</h3>
            <p>
              {business.address.street}<br />
              {business.address.postalCode} {business.address.locality}<br />
              {business.address.country}
            </p>
            <a href={business.mapUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              Abrir no Google Maps <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="contact-card">
            <span className="contact-card__index">02 / CONTACTO</span>
            <Phone size={22} strokeWidth={1.4} aria-hidden="true" />
            <h3>{content.contact.phoneTitle}</h3>
            <a href={business.phoneHref} className="contact-card__phone">{business.phoneDisplay}</a>
            <WhatsAppLink className="text-link">
              Enviar mensagem <ArrowUpRight size={16} aria-hidden="true" />
            </WhatsAppLink>
          </div>

          <div className="contact-card">
            <span className="contact-card__index">03 / REDES SOCIAIS</span>
            <Instagram size={22} strokeWidth={1.4} aria-hidden="true" />
            <h3>{content.contact.socialsTitle}</h3>
            <a href={business.socials.instagram.url} target="_blank" rel="noopener noreferrer" className="contact-card__social">
              {business.socials.instagram.handle} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={business.socials.denise.url} target="_blank" rel="noopener noreferrer" className="contact-card__social">
              {business.socials.denise.handle} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="closing-section section-shell">
        <div className="closing-section__inner">
          <span className="eyebrow"><span aria-hidden="true" /> {content.closing.eyebrow}</span>
          <h2>{content.closing.titleStart}<br /><em>{content.closing.titleEmphasis}</em></h2>
          <p>{content.closing.description}</p>
          <div className="closing-section__actions">
            <WhatsAppLink className="button button--light">WhatsApp</WhatsAppLink>
            <a href={business.phoneHref} className="button button--on-dark">
              Ligar {business.phoneDisplay}
            </a>
          </div>
          <div className="closing-section__signature">
            <BrandLockup variant="footer" />
            <span>CALDAS DE SÃO JORGE · PORTUGAL</span>
          </div>
        </div>
      </section>
    </>
  );
}
