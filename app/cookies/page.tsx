import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { alternates: { canonical: "/cookies" } } : {}),
  title: "Política de Cookies",
  description: "Informação sobre cookies utilizados no website de Andreia Barroqueiro.",
};

export default function CookiesPage() {
  return (
    <article className="legal-page section-shell">
      <span className="eyebrow"><span aria-hidden="true" /> INFORMAÇÃO LEGAL</span>
      <h1>Política de <em>Cookies.</em></h1>
      <p className="legal-page__lead">
        O website foi preparado para funcionar sem ferramentas próprias de
        publicidade ou análise de comportamento.
      </p>

      <section>
        <h2>1. O que são cookies?</h2>
        <p>
          Cookies são pequenos ficheiros que podem ser armazenados no
          dispositivo quando um website é visitado. Podem ser utilizados para
          assegurar funcionalidades, memorizar preferências ou recolher
          informação estatística e publicitária.
        </p>
      </section>

      <section>
        <h2>2. Utilização atual</h2>
        <p>
          Na implementação atual, este website não integra ferramentas de
          analytics, publicidade, pixels de marketing ou sistemas próprios de
          perfilagem. Não foi configurado qualquer mecanismo de consentimento
          porque não foram adicionados cookies não essenciais.
        </p>
      </section>

      <section>
        <h2>3. Serviços de terceiros</h2>
        <p>
          As ligações para WhatsApp, Instagram e Google Maps direcionam o
          visitante para serviços externos. Esses fornecedores podem utilizar
          cookies ou tecnologias semelhantes nos seus próprios websites,
          sujeitos às respetivas políticas e definições.
        </p>
      </section>

      <section>
        <h2>4. Alterações futuras</h2>
        <p>
          Caso sejam adicionadas ferramentas de análise, publicidade,
          incorporação de conteúdos externos ou outros cookies não essenciais,
          esta política deverá ser atualizada e deverá ser implementado um
          mecanismo de consentimento adequado antes da sua utilização, quando
          legalmente exigido.
        </p>
      </section>

      <p className="legal-page__note">
        Esta página descreve apenas as funcionalidades atualmente previstas no
        código. A configuração final do alojamento e de serviços de terceiros
        deve ser verificada antes da publicação.
      </p>
      <Link href="/" className="text-link">Voltar ao início</Link>
    </article>
  );
}
