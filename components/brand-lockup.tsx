import Image from "next/image";
import Link from "next/link";
import { business } from "@/lib/business";

type BrandLockupProps = {
  variant?: "header" | "footer";
};

export function BrandLockup({ variant = "header" }: BrandLockupProps) {
  return (
    <Link
      href="/#inicio"
      className={"brand-lockup brand-lockup--" + variant}
      aria-label={business.fullName + " — página inicial"}
    >
      {business.brand.logoSrc ? (
        <Image
          src={business.brand.logoSrc}
          alt={business.brand.logoAlt}
          width={280}
          height={104}
          priority={variant === "header"}
          className="brand-lockup__image"
        />
      ) : (
        <span className="brand-lockup__text" aria-label={business.brand.logoAlt}>
          <span className="brand-lockup__name">Andreia Barroqueiro</span>
          <span className="brand-lockup__descriptor">
            Cabeleireiro <i aria-hidden="true">&</i> Estética
          </span>
        </span>
      )}
    </Link>
  );
}
