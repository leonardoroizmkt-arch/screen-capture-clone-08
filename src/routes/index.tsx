import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { LOGO_ALT, SiteFooter, SiteHeader, WHATSAPP, logoBrancaUrl } from "@/components/site-layout";

const TITLE = "Caldas & Beghini Advogados | Direito Imobiliário e Agrário em Goiânia";
const DESC =
  "Escritório de advocacia em Goiânia com atuação em Direito Imobiliário e Direito Agrário: compra e venda, regularização de imóveis, crédito rural, alongamento de dívidas e holding rural.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "https://caldasebeghini.adv.br/" }],
  }),
  component: Home,
});

const areas = [
  {
    title: "Direito Imobiliário",
    lead: "Segurança jurídica em cada etapa da vida de um imóvel, da aquisição ao registro.",
    path: "M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6",
    items: [
      "Compra e venda e due diligence imobiliária",
      "Regularização de imóveis: matrícula, retificação de registro e usucapião",
      "Assessoria a imobiliárias, construtoras e incorporadoras",
      "Contratos imobiliários, distratos e incorporação",
      "Locação, condomínio e contencioso imobiliário",
    ],
  },
  {
    title: "Direito Agrário",
    lead: "Atuação para produtores rurais e empresas do agronegócio, com foco na proteção da terra e da atividade produtiva.",
    path: "M12 21V9M12 9c0-3 2-5 5-5 0 3-2 5-5 5zM12 13c0-3-2-5-5-5 0 3 2 5 5 5zM4 21h16",
    items: [
      "Crédito rural, dívida bancária e alongamento de dívidas",
      "Revisão de contratos bancários e defesa em execuções",
      "Regularização fundiária e georreferenciamento",
      "Holding rural e planejamento sucessório",
      "Contratos agrários: arrendamento e parceria",
    ],
  },
];

const steps = [
  ["01", "Conversa inicial", "Você explica a situação. Avaliamos se há medida jurídica cabível, quais caminhos existem e quais riscos estão envolvidos."],
  ["02", "Diagnóstico documental", "Analisamos matrícula, contratos, dívidas e estrutura patrimonial antes de propor qualquer estratégia."],
  ["03", "Proposta com escopo e etapas", "Escopo, etapas e responsabilidades definidos por escrito antes do início do trabalho."],
  ["04", "Execução e acompanhamento", "Você recebe atualizações periódicas, em linguagem que não exige tradução."],
];

const partners = [
  { name: "Dr. Jorge Felipe Caldas de Oliveira", oab: "OAB/GO [nº]" },
  { name: "Dr. David Pessoa Beghini Siqueira", oab: "OAB/GO [nº]" },
];

const faqs = [
  { q: "Vocês atendem fora de Goiânia?", a: "Sim. Parte relevante do trabalho, como análise documental e planejamento, é feita à distância. Reuniões presenciais são agendadas quando o caso exige." },
  { q: "O que é due diligence imobiliária e quando ela é necessária?", a: "É a análise da situação jurídica do imóvel e de quem vende antes da compra: matrícula, certidões, ônus, ações judiciais e débitos. É recomendada em aquisições relevantes, especialmente de imóveis rurais e de imóveis na planta." },
  { q: "Quanto tempo demora uma usucapião?", a: "Depende da via. A usucapião extrajudicial, feita em cartório, pode se resolver em meses quando a documentação está completa e não há oposição. A judicial costuma levar mais tempo. O primeiro passo é analisar a matrícula e a cadeia possessória para saber qual via é possível." },
  { q: "A dívida de crédito rural pode ser alongada?", a: "Em determinadas situações, sim. As normas do crédito rural preveem hipóteses de prorrogação, por exemplo quando há frustração de safra ou dificuldade de comercialização. A análise do contrato e da situação concreta indica se o caso se enquadra." },
  { q: "Holding vale a pena para qualquer patrimônio?", a: "Nem sempre. A estrutura tem custo de constituição e de manutenção. Antes de recomendar, analisamos patrimônio, renda, número de herdeiros e regime tributário. Se não fizer sentido, dizemos." },
];

const inputClass =
  "w-full bg-night border border-sand/15 rounded px-4 py-3 text-sand placeholder:text-sand/40 focus:border-gold focus:outline-none transition";

function ContactForm() {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim().slice(0, 1000);
    const lines = [
      "Olá, vim pelo site da Caldas & Beghini.",
      `Nome: ${get("nome")}`,
      `WhatsApp: ${get("whatsapp")}`,
      get("cidade") && `Cidade/Estado: ${get("cidade")}`,
      get("assunto") && `Assunto: ${get("assunto")}`,
      get("mensagem") && `Mensagem: ${get("mensagem")}`,
    ].filter(Boolean);
    window.open(`${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    setSent(true);
  }
  if (sent) {
    return (
      <div className="bg-night/50 border border-gold/30 rounded-lg p-8 flex flex-col justify-center" role="status">
        <div className="rule mb-6" />
        <p className="font-display text-2xl text-sand mb-3">Mensagem preparada.</p>
        <p className="text-sand/70 leading-relaxed mb-6">
          Abrimos o WhatsApp do escritório com os seus dados. Basta confirmar o envio por lá.
        </p>
        <button onClick={() => setSent(false)} className="self-start text-gold text-sm underline underline-offset-4">
          Enviar outra mensagem
        </button>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="bg-night/50 border border-sand/10 rounded-lg p-7 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <input name="nome" required maxLength={100} placeholder="Nome *" aria-label="Nome" className={inputClass} />
        <input name="whatsapp" type="tel" required maxLength={30} placeholder="WhatsApp *" aria-label="WhatsApp" className={inputClass} />
      </div>
      <input name="cidade" maxLength={100} placeholder="Cidade / Estado" aria-label="Cidade / Estado" className={inputClass} />
      <select name="assunto" aria-label="Assunto" className={inputClass + " text-sand/70"} defaultValue="">
        <option value="">Assunto</option>
        <option>Direito Imobiliário</option>
        <option>Direito Agrário</option>
        <option>Outro assunto</option>
      </select>
      <textarea name="mensagem" rows={5} maxLength={1000} placeholder="Mensagem" aria-label="Mensagem" className={inputClass} />
      <label className="flex gap-3 text-sm text-sand/60">
        <input type="checkbox" required className="mt-1 shrink-0 accent-gold" />
        <span>
          Autorizo o contato do escritório e o tratamento dos meus dados para essa finalidade, conforme a{" "}
          <a href="/politica-de-privacidade" className="text-gold underline underline-offset-2">Política de Privacidade</a>.
        </span>
      </label>
      <button type="submit" className="w-full bg-gold text-night font-semibold py-4 rounded hover:bg-gold/90 transition">
        Enviar mensagem
      </button>
    </form>
  );
}

function Home() {
  return (
    <div className="font-sans bg-background text-night antialiased">
      <SiteHeader />

      {/* HERO */}
      <section id="top" className="bg-night text-sand">
        <div className="mx-auto max-w-4xl px-5 py-24 md:py-32 text-center flex flex-col items-center">
          <img src={logoBrancaUrl} alt={LOGO_ALT} className="h-24 w-auto mb-10" />
          <p className="text-gold text-xs tracking-[0.35em] mb-6">GOIÂNIA · GOIÁS</p>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.08] mb-7">
            Advocacia em Direito Imobiliário e Direito Agrário
          </h1>
          <p className="text-lg text-sand/75 leading-relaxed mb-10 max-w-2xl">
            Assessoria consultiva e atuação contenciosa para pessoas, empresas e produtores rurais que
            precisam de segurança jurídica nas decisões sobre o próprio patrimônio.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="#areas" className="bg-gold text-night font-semibold px-7 py-4 rounded hover:bg-gold/90 transition">
              Conheça as áreas de atuação
            </a>
            <a href="#contato" className="border border-sand/30 text-sand px-7 py-4 rounded hover:border-gold hover:text-gold transition">
              Contato
            </a>
          </div>
        </div>
      </section>

      {/* ESCRITÓRIO */}
      <section id="escritorio" className="bg-sand">
        <div className="mx-auto max-w-3xl px-5 py-20 md:py-28">
          <div className="rule mb-7" />
          <h2 className="font-display text-3xl md:text-4xl mb-8">O escritório</h2>
          <div className="space-y-5 text-lg text-night/75 leading-relaxed">
            <p>
              A Caldas &amp; Beghini Advogados Associados é um escritório com sede em Goiânia, conduzido
              pelos sócios <strong className="text-night">Dr. Jorge Felipe Caldas de Oliveira</strong> e{" "}
              <strong className="text-night">Dr. David Pessoa Beghini Siqueira</strong>.
            </p>
            <p>
              A atuação se concentra em duas frentes: o Direito Imobiliário, que reúne operações de compra e
              venda, regularização de imóveis e assessoria a empresas do setor, e o Direito Agrário, voltado
              ao produtor rural e ao agronegócio.
            </p>
            <p>
              Cada caso começa pela análise documental. A estratégia vem depois, definida por escrito e
              explicada em linguagem clara.
            </p>
          </div>
        </div>
      </section>

      {/* ÁREAS */}
      <section id="areas" className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <div className="rule mb-7" />
          <h2 className="font-display text-3xl md:text-4xl mb-14">Áreas de atuação</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {areas.map((a) => (
              <div key={a.title} className="border border-night/10 rounded-lg p-8 md:p-10 hover:border-gold/60 transition">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-gold mb-6">
                  <path d={a.path} />
                </svg>
                <h3 className="font-display text-2xl mb-3">{a.title}</h3>
                <p className="text-night/70 leading-relaxed mb-6">{a.lead}</p>
                <div className="h-px bg-gold/40 mb-6" />
                <ul className="space-y-3">
                  {a.items.map((i) => (
                    <li key={i} className="flex gap-3 text-night/75 leading-relaxed">
                      <span className="mt-2.5 h-px w-3 bg-gold shrink-0" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMO TRABALHAMOS */}
      <section id="como-trabalhamos" className="bg-sand">
        <div className="mx-auto max-w-5xl px-5 py-20 md:py-28">
          <div className="rule mb-7" />
          <h2 className="font-display text-3xl md:text-4xl mb-14">Como trabalhamos</h2>
          <ol className="grid gap-10 md:grid-cols-2">
            {steps.map(([n, t, d]) => (
              <li key={n} className="flex gap-6">
                <span className="font-display text-3xl text-gold shrink-0 w-12">{n}</span>
                <div>
                  <h3 className="font-display text-xl mb-2">{t}</h3>
                  <p className="text-night/70 leading-relaxed">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SÓCIOS */}
      <section id="socios" className="bg-night text-sand">
        <div className="mx-auto max-w-5xl px-5 py-20 md:py-28">
          <div className="rule mb-7" />
          <h2 className="font-display text-3xl md:text-4xl mb-14">Sócios</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {partners.map((p) => (
              <div key={p.name} className="border border-sand/10 rounded-lg overflow-hidden">
                <div className="aspect-[4/5] bg-deep flex items-center justify-center text-sand/25">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                  </svg>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-xl mb-1">{p.name}</h3>
                  <p className="text-gold text-sm mb-4">{p.oab}</p>
                  <p className="text-sand/65 leading-relaxed">[minibio a ser enviada]</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DÚVIDAS */}
      <section id="duvidas" className="bg-background">
        <div className="mx-auto max-w-3xl px-5 py-20 md:py-28">
          <div className="rule mb-7" />
          <h2 className="font-display text-3xl md:text-4xl mb-12">Perguntas frequentes</h2>
          <div className="divide-y divide-night/10 border-y border-night/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex justify-between items-center gap-4 cursor-pointer list-none font-display text-lg">
                  {f.q}
                  <span className="text-gold text-2xl group-open:rotate-45 transition shrink-0">+</span>
                </summary>
                <p className="mt-4 text-night/70 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="bg-night text-sand border-t border-gold/20">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28 grid gap-14 lg:grid-cols-2">
          <div>
            <div className="rule mb-7" />
            <h2 className="font-display text-3xl md:text-4xl mb-5">Contato</h2>
            <p className="text-lg text-sand/75 leading-relaxed mb-9">
              Para falar com o escritório, use os canais abaixo ou envie uma mensagem pelo formulário.
            </p>
            <div className="space-y-5 text-sand/70">
              <p><span className="text-gold font-semibold">WhatsApp</span><br /><a href={WHATSAPP} className="hover:text-gold">(62) 98218-4938</a></p>
              <p><span className="text-gold font-semibold">E-mail</span><br /><a href="mailto:caldasebeghini@gmail.com" className="hover:text-gold">caldasebeghini@gmail.com</a></p>
              <p><span className="text-gold font-semibold">Endereço</span><br />Rua Brasil, n.º 50, Sala 2-H, Setor Bueno<br />Goiânia - GO, CEP 74.215-070</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LegalService",
            name: "Caldas & Beghini Advogados Associados",
            description: "Escritório de advocacia em Goiânia com atuação em Direito Imobiliário e Direito Agrário.",
            telephone: "+55 62 98218-4938",
            url: "https://caldasebeghini.adv.br",
            areaServed: "Goiás",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Rua Brasil, n.º 50, Sala 2-H, Setor Bueno",
              addressLocality: "Goiânia",
              addressRegion: "GO",
              postalCode: "74215-070",
              addressCountry: "BR",
            },
            sameAs: ["https://www.instagram.com/caldasebeghini_oficial"],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </div>
  );
}
