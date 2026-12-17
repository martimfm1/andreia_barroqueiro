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
          width={500}
          height={500}
          priority={variant === "header"}
          className="brand-lockup__image"
        />
      ) : (
        <span className="brand-lockup__pending" aria-label="Logótipo oficial por integrar">
          <span aria-hidden="true" />
          <span className="brand-lockup__pending-label">Identidade oficial</span>
        </span>
      )}
    </Link>
  );
}
