import type { SVGProps } from "react";

type BrandMonogramProps = SVGProps<SVGSVGElement>;

/** Decorative AB monogram derived from the proportions and serif character of the official logo. */
export function BrandMonogram(props: BrandMonogramProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7 56C20 47 28 40 39 42C51 44 58 57 70 53C81 49 89 39 96 37"
        stroke="#D7B34B"
        strokeWidth="10"
        strokeLinecap="round"
        opacity=".72"
      />
      <text x="15" y="77">A</text>
      <text className="monogram-b" x="48" y="77">B</text>
    </svg>
  );
}
