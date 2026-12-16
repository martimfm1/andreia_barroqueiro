import { Scissors, Sparkles } from "lucide-react";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { getServiceMessage, type ServiceGroup } from "@/lib/business";

type ServiceCardProps = {
  group: ServiceGroup;
  variant: "hair" | "beauty";
};

export function ServiceCard({ group, variant }: ServiceCardProps) {
  const Icon = variant === "hair" ? Scissors : Sparkles;

  return (
    <article className={"service-card service-card--" + variant}>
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
      <p className="service-card__note">
        O catálogo detalhado está em validação. Contacta-nos para confirmar os
        serviços disponíveis e a respetiva disponibilidade.
      </p>
      <WhatsAppLink className="text-link" message={getServiceMessage(group.title)}>
        Consultar disponibilidade
      </WhatsAppLink>
      <span className="service-card__index" aria-hidden="true">{group.number}</span>
    </article>
  );
}
