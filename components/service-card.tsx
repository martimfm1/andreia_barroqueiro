import { ArrowUpRight, Check, Scissors, Sparkles } from "lucide-react";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { getServiceMessage, type ServiceGroup } from "@/lib/business";

type ServiceCardProps = {
  group: ServiceGroup;
};

export function ServiceCard({ group }: ServiceCardProps) {
  const Icon = group.variant === "hair" ? Scissors : Sparkles;
  const confirmedItems = group.catalogConfirmed
    ? group.items.filter((item) => item.confirmed)
    : [];
  const initials = group.professional
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <article className={"service-card service-card--" + group.variant}>
      <header className="service-card__header">
        <div className="service-card__category">
          <span className="service-card__icon">
            <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <span>Área {group.number}</span>
        </div>
        <a
          className="service-card__profile"
          href={group.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={"Ver Instagram de " + group.professional}
        >
          Instagram <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </header>

      <div className="service-card__content">
        <h3>{group.title}</h3>
        <p className="service-card__description">{group.description}</p>

        <div className="service-card__catalog">
          <span className="service-card__catalog-label">Serviços disponíveis</span>
          {confirmedItems.length > 0 ? (
            <ul className="service-card__items">
              {confirmedItems.map((item) => (
                <li key={item.name}>
                  <Check size={15} strokeWidth={2} aria-hidden="true" />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="service-card__note">
              A lista desta área está a ser atualizada. Contacta-nos para confirmar
              os serviços disponíveis.
            </p>
          )}
        </div>
      </div>

      <footer className="service-card__footer">
        <div className="service-card__professional">
          <span className="service-card__avatar" aria-hidden="true">{initials}</span>
          <span className="service-card__professional-details">
            <span>Com</span>
            <strong>{group.professional}</strong>
          </span>
        </div>
        <WhatsAppLink
          className="service-card__cta"
          message={getServiceMessage(group.title)}
        >
          Consultar disponibilidade <ArrowUpRight size={16} aria-hidden="true" />
        </WhatsAppLink>
      </footer>
    </article>
  );
}
