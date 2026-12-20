import Link from "next/link";

export default function NotFound() {
  return (
    <section className="legal-page section-shell">
      <header className="legal-page__hero">
        <h1>Esta página não existe.</h1>
        <p className="legal-page__lead">
          Regressa ao início para continuar a explorar.
        </p>
        <Link href="/" className="button button--dark">Voltar ao início</Link>
      </header>
    </section>
  );
}
