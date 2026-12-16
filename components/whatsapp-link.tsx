import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/business";

type WhatsAppLinkProps = {
  children: ReactNode;
  message?: string;
  className?: string;
  showArrow?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
};

export function WhatsAppLink({
  children,
  message,
  className = "",
  showArrow = true,
  ariaLabel,
  onClick,
}: WhatsAppLinkProps) {
  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span>{children}</span>
      {showArrow ? <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" /> : null}
    </a>
  );
}
