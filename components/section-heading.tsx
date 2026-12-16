type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  number?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  number,
}: SectionHeadingProps) {
  return (
    <div className={"section-heading section-heading--" + align}>
      <div className="section-heading__meta">
        <span className="eyebrow"><span aria-hidden="true" />{eyebrow}</span>
        {number ? <span className="section-heading__number">{number}</span> : null}
      </div>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
