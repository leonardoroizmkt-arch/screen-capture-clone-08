import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-layout";

const TITLE = "Política de Privacidade | Caldas & Beghini Advogados";
const DESC = "Como a Caldas & Beghini Advogados Associados trata os dados pessoais enviados pelo site, conforme a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "https://caldasebeghini.adv.br/politica-de-privacidade" }],
  }),
  component: Privacy,
});

const sections: [string, string[]][] = [
  ["1. Quem somos", ["Caldas & Beghini Advogados Associados, com sede na Rua Brasil, n.º 50, Sala 2-H, Setor Bueno, Goiânia - GO, CEP 74.215-070, é a controladora dos dados pessoais tratados por meio deste site, nos termos da Lei n.º 13.709/2018 (Lei Geral de Proteção de Dados, LGPD)."]],
  ["2. Dados coletados", ["Pelo formulário de contato, coletamos apenas os dados que você informa: nome, número de WhatsApp, cidade/estado, assunto e o conteúdo da mensagem.", "Ao enviar o formulário, essas informações são encaminhadas ao WhatsApp do escritório por iniciativa sua. O site não armazena os dados em banco de dados próprio."]],
  ["3. Finalidade", ["Os dados são utilizados exclusivamente para retornar o seu contato e prestar as informações solicitadas. Não são utilizados para envio de publicidade."]],
  ["4. Base legal", ["O tratamento se fundamenta no seu consentimento (art. 7º, I, da LGPD), manifestado ao marcar a caixa de autorização antes do envio da mensagem."]],
  ["5. Compartilhamento", ["O escritório não compartilha, vende ou cede os seus dados a terceiros. A comunicação ocorre por meio do WhatsApp, serviço sujeito à política de privacidade própria do seu fornecedor."]],
  ["6. Retenção", ["Os dados são mantidos apenas pelo tempo necessário para responder ao contato. Caso o atendimento resulte em contratação, as informações passam a ser tratadas conforme o contrato de prestação de serviços e as obrigações legais e éticas da advocacia, incluindo o sigilo profissional."]],
  ["7. Direitos do titular", ["Você pode, a qualquer momento, solicitar: confirmação da existência de tratamento; acesso aos dados; correção de dados incompletos ou desatualizados; anonimização, bloqueio ou eliminação de dados desnecessários; eliminação dos dados tratados com base no consentimento; informação sobre compartilhamento; e revogação do consentimento."]],
  ["8. Segurança", ["Adotamos medidas técnicas e administrativas razoáveis para proteger os dados pessoais contra acessos não autorizados e situações de perda ou alteração."]],
  ["9. Cookies e hospedagem", ["O site não utiliza cookies de publicidade ou rastreamento. O provedor de hospedagem pode registrar dados técnicos de acesso necessários ao funcionamento e à segurança do site."]],
  ["10. Contato", ["Para exercer seus direitos ou tirar dúvidas sobre esta política, escreva para caldasebeghini@gmail.com."]],
];

function Privacy() {
  return (
    <div className="font-sans bg-background text-night antialiased">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-20 md:py-28">
        <div className="rule mb-7" />
        <h1 className="font-display text-3xl md:text-4xl mb-4">Política de Privacidade</h1>
        <p className="text-night/60 mb-12">Última atualização: dezembro de 2026.</p>
        <div className="space-y-10">
          {sections.map(([t, ps]) => (
            <section key={t}>
              <h2 className="font-display text-xl mb-3">{t}</h2>
              {ps.map((p) => (
                <p key={p} className="text-night/75 leading-relaxed mb-3">{p}</p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
