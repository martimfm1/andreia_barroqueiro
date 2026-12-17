import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/lib/business";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { alternates: { canonical: "/privacidade" } } : {}),
  title: "Política de Privacidade",
  description: "Informação sobre privacidade e tratamento de dados no website de Andreia Barroqueiro.",
};

export default function PrivacyPage() {
  return (
    <article className="legal-page section-shell">
      <span className="eyebrow"><span aria-hidden="true" /> INFORMAÇÃO LEGAL</span>
      <h1>Política de <em>Privacidade.</em></h1>
      <p className="legal-page__lead">
        Esta página descreve o funcionamento atual deste website. Deve ser
        revista pela responsável do estabelecimento antes da publicação definitiva.
      </p>

      <section>
        <h2>1. Responsável pelo tratamento</h2>
        <p>
          A informação pública apresentada neste website identifica o
          estabelecimento como {business.fullName}, com morada em
          { " " }{business.address.formatted}. Para questões relacionadas com
          privacidade, poderá ser utilizado o contacto telefónico
          { " " }<a href={business.phoneHref}>{business.phoneDisplay}</a> ou o
          WhatsApp disponibilizado no website.
        </p>
        <p>
          A identificação jurídica completa da entidade responsável e os
          restantes elementos exigíveis devem ser confirmados pela proprietária.
        </p>
      </section>

      <section>
        <h2>2. Dados recolhidos através deste website</h2>
        <p>
          O website não disponibiliza formulários, criação de contas,
          funcionalidades de reserva ou uma base de dados de clientes. Não
          existe atualmente uma funcionalidade própria que solicite ou guarde
          dados pessoais através de formulários.
        </p>
        <p>
          Ao selecionar os contactos, o visitante pode abrir serviços externos
          como WhatsApp, Instagram, telefone ou Google Maps. Os dados
          facultados diretamente nesses serviços são tratados segundo as
          políticas e condições dos respetivos fornecedores.
        </p>
      </section>

      <section>
        <h2>3. Finalidades e conservação</h2>
        <p>
          Este website tem finalidade informativa e facilita o contacto com o
          estabelecimento. Não mantém atualmente um registo próprio de pedidos
          de marcação nem um histórico de clientes.
        </p>
      </section>

      <section>
        <h2>4. Direitos dos titulares</h2>
        <p>
          Os direitos previstos na legislação de proteção de dados aplicável,
          incluindo o RGPD, dependem do contexto e do tratamento realizado.
          Para questões relacionadas com dados partilhados diretamente com
          plataformas externas, deverá ser contactado o respetivo fornecedor.
        </p>
      </section>

      <section>
        <h2>5. Ligações externas</h2>
        <p>
          Este website inclui ligações para plataformas de terceiros. A
          utilização dessas plataformas está sujeita às respetivas políticas de
          privacidade e não é controlada por este website.
        </p>
      </section>

      <section>
        <h2>6. Alterações</h2>
        <p>
          Esta informação deverá ser atualizada sempre que sejam adicionados
          formulários, ferramentas de análise, publicidade, sistemas de
          marcação ou outras funcionalidades que alterem o tratamento de dados.
        </p>
      </section>

      <p className="legal-page__note">
        Esta página é uma descrição informativa da implementação atual e não
        constitui validação jurídica. A proprietária deve confirmar a
        identificação do responsável, os processos reais do negócio e a
        informação legal antes do lançamento.
      </p>
      <Link href="/" className="text-link">Voltar ao início</Link>
    </article>
  );
}
