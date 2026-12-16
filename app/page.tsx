import {
  ArrowDown,
  ArrowUpRight,
  Instagram,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { BrandLockup } from "@/components/brand-lockup";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { business } from "@/lib/business";
import { getLocalBusinessSchema } from "@/lib/seo";

const galleryCategories = [
  { number: "01", name: "Cabeleireiro", note: "Fotografias reais a adicionar" },
  { number: "02", name: "Unhas", note: "Fotografias reais a adicionar" },
  { number: "03", name: "Pestanas", note: "Fotografias reais a adicionar" },
  { number: "04", name: "O espaço", note: "Fotografias reais a adicionar" },
];

const localBusinessSchema = getLocalBusinessSchema();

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
            Caldas de São Jorge · Santa Maria da Feira
          </div>
          <h1>A beleza tem a <em>tua assinatura.</em></h1>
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
            <span>Um momento de cuidado, pensado para ti.</span>
          </div>
        </div>

        <div className="hero-art" role="img" aria-label="Composição gráfica da identidade do salão">
          <div className="hero-art__frame">
            <div className="hero-art__wash" />
            <div className="hero-art__content">
              <span className="hero-art__top">BELEZA · CUIDADO · DETALHE</span>
              <span className="hero-art__ornament" aria-hidden="true">✳</span>
              <p>O teu momento começa aqui.</p>
              <span className="hero-art__bottom">CALDAS DE SÃO JORGE</span>
            </div>
            <span className="hero-art__side-note">ANDREIA BARROQUEIRO</span>
          </div>
          <div className="hero-art__caption">
            <span>01 — IDENTIDADE</span>
            <span>Uma pausa para ti</span>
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
          <span className="intro-section__rule" />
          <span className="intro-section__small">Cuidado pessoal, sem pressa.</span>
        </div>
        <div className="intro-section__content">
          <SectionHeading
            eyebrow="Bem-vinda"
            title="Um espaço dedicado a ti."
            description={business.introduction}
          />
          <a className="text-link" href="#equipa">
            Conhece a equipa <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="services-section section-shell section-shell--wide" id="servicos">
        <div className="section-topline">
          <SectionHeading
            eyebrow="O que fazemos"
            title="Cuidado em cada detalhe."
            description="Duas áreas de especialidade, um mesmo cuidado com cada pessoa."
            number="01 — 02"
          />
          <span className="section-side-note">SERVIÇOS & ESPECIALIDADES</span>
        </div>
        <div className="services-grid">
          <ServiceCard group={business.serviceGroups[0]} variant="hair" />
          <ServiceCard group={business.serviceGroups[1]} variant="beauty" />
        </div>
        <p className="section-footnote">
          A lista detalhada de serviços encontra-se em validação. Fala connosco
          para confirmar o catálogo atualizado.
        </p>
      </section>

      <section className="team-section section-shell section-shell--wide" id="equipa">
        <div className="team-section__intro">
          <SectionHeading
            eyebrow="Quem cuida de ti"
            title="Duas profissionais. O mesmo cuidado."
            description="Conhece as pessoas por detrás das especialidades do espaço."
          />
        </div>
        <div className="team-grid">
          {business.team.map((member, index) => (
            <article className="team-card" key={member.name}>
              <div className="team-card__visual">
                <span className="team-card__number">0{index + 1}</span>
                <span className="team-card__visual-text">
                  {index === 0 ? "CABELO" : "NAILS & LASHES"}
                </span>
                <span className="team-card__visual-caption">Fotografia oficial a adicionar</span>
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
            eyebrow="Um olhar mais próximo"
            title="Cada detalhe conta uma história."
            description="Uma seleção visual do trabalho e do espaço será apresentada aqui."
          />
          <span className="section-side-note">GALERIA</span>
        </div>
        <div className="gallery-grid">
          {galleryCategories.map((item, index) => (
            <div className={"gallery-placeholder gallery-placeholder--" + (index + 1)} key={item.number}>
              <span className="gallery-placeholder__number">{item.number}</span>
              <div className="gallery-placeholder__center">
                <Sparkles size={22} strokeWidth={1.2} aria-hidden="true" />
                <h3>{item.name}</h3>
                <p>{item.note}</p>
              </div>
              <span className="gallery-placeholder__status">PORTFÓLIO EM PREPARAÇÃO</span>
            </div>
          ))}
        </div>
        <p className="section-footnote">
          As imagens serão substituídas por fotografias reais e autorizadas das
          profissionais e do estabelecimento.
        </p>
      </section>

      <section className="experience-section section-shell">
        <div className="experience-section__frame">
          <div className="experience-section__copy">
            <span className="eyebrow"><span aria-hidden="true" /> A EXPERIÊNCIA</span>
            <h2>Porque <em>cada detalhe</em> importa.</h2>
            <p>
              Acreditamos que cuidar de ti começa muito antes do resultado
              final. Está na atenção, na conversa e no tempo dedicado a cada
              momento.
            </p>
            <WhatsAppLink className="text-link">
              Fala connosco <ArrowUpRight size={17} aria-hidden="true" />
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
            eyebrow="Estamos por aqui"
            title="Reserva um momento para ti."
            description="Entra em contacto connosco e consulta a disponibilidade para a tua próxima visita."
          />
          <WhatsAppLink className="button button--dark contact-main-cta">
            Falar pelo WhatsApp
          </WhatsAppLink>
        </div>

        <div className="contact-grid">
          <div className="contact-card contact-card--address">
            <span className="contact-card__index">01 / LOCALIZAÇÃO</span>
            <MapPin size={22} strokeWidth={1.4} aria-hidden="true" />
            <h3>Visita-nos.</h3>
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
            <h3>Estamos à distância de uma chamada.</h3>
            <a href={business.phoneHref} className="contact-card__phone">{business.phoneDisplay}</a>
            <WhatsAppLink className="text-link">
              Enviar mensagem <ArrowUpRight size={16} aria-hidden="true" />
            </WhatsAppLink>
          </div>

          <div className="contact-card">
            <span className="contact-card__index">03 / REDES SOCIAIS</span>
            <Instagram size={22} strokeWidth={1.4} aria-hidden="true" />
            <h3>Acompanha o nosso trabalho.</h3>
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
          <span className="eyebrow"><span aria-hidden="true" /> O TEU PRÓXIMO MOMENTO</span>
          <h2>Um momento para ti.<br /><em>Quando estiveres pronta.</em></h2>
          <p>Estamos disponíveis para esclarecer dúvidas e ajudar-te a encontrar a melhor disponibilidade.</p>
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
