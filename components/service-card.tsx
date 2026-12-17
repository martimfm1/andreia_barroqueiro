import { Scissors, Sparkles } from "lucide-react";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { getServiceMessage, type ServiceGroup } from "@/lib/business";

type ServiceCardProps = {
  group: ServiceGroup;
};

export function ServiceCard({ group }: ServiceCardProps) {
  const Icon = group.variant === "hair" ? Scissors : Sparkles;
  const confirmedItems = group.items.filter((item) => item.confirmed);

  return (
    <article className={"service-card service-card--" + group.variant}>
      <div className="service-card__topline">
        <span>{group.number} / ESPECIALIDADE</span>
        <Icon size={21} strokeWidth={1.35} aria-hidden="true" />
      </div>
      <h3>{group.title}</h3>
      <p className="service-card__description">{group.description}</p>
      <div className="service-card__professional">
        <span>Com</span>
        <strong>{group.professional}</strong>
      </div>
      {group.catalogConfirmed && confirmedItems.length > 0 ? (
        <ul className="service-card__items">
          {confirmedItems.map((item) => <li key={item.name}>{item.name}</li>)}
        </ul>
      ) : (
        <p className="service-card__note">
          O catálogo detalhado está em validação. Contacta-nos para confirmar os
          serviços disponíveis e a respetiva disponibilidade.
        </p>
      )}
      <WhatsAppLink className="text-link" message={getServiceMessage(group.title)}>
        Consultar disponibilidade
      </WhatsAppLink>
      <span className="service-card__index" aria-hidden="true">{group.number}</span>
    </article>
  );
}
