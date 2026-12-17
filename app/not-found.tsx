import Link from "next/link";

export default function NotFound() {
  return (
    <section className="legal-page section-shell">
      <span className="eyebrow"><span aria-hidden="true" /> 404 — PÁGINA NÃO ENCONTRADA</span>
      <h1>Este caminho não existe.</h1>
      <p className="legal-page__lead">
        A página que procuras pode ter mudado de lugar. Regressa ao início para
        continuares a descobrir o nosso espaço.
      </p>
      <Link href="/" className="button button--dark">Voltar ao início</Link>
    </section>
  );
}
