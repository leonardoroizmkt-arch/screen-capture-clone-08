import { useState } from "react";
import logoBranca from "@/assets/logo-branca.png.asset.json";

export const WHATSAPP = "https://wa.me/5562982184938";
export const LOGO_ALT = "Caldas & Beghini Advogados Associados";
export const logoBrancaUrl = logoBranca.url;

const navLinks = [
  { href: "/#escritorio", label: "O escritório" },
  { href: "/#areas", label: "Áreas de atuação" },
  { href: "/#como-trabalhamos", label: "Como trabalhamos" },
  { href: "/#socios", label: "Sócios" },
  { href: "/#duvidas", label: "Dúvidas" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-night/95 backdrop-blur border-b border-gold/20">
      <div className="mx-auto max-w-7xl px-5 h-20 flex items-center justify-between gap-6">
        <a href="/" className="flex items-center gap-3 text-sand">
          <img src={logoBranca.url} alt={LOGO_ALT} className="h-9 w-auto" />
          <span className="font-display text-lg leading-tight">
            CALDAS <span className="text-gold">&amp;</span> BEGHINI
            <span className="block text-[10px] tracking-[0.28em] text-sand/50 font-sans">
              ADVOGADOS ASSOCIADOS
            </span>
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-7 text-sm text-sand/80">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-gold transition">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex bg-gold text-night font-semibold text-sm px-5 py-2.5 rounded hover:bg-gold/90 transition"
        >
          Contato
        </a>
        <button
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden text-sand"
          aria-label="Abrir menu"
          aria-expanded={open}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-sand/10 bg-night px-5 py-4 space-y-3 text-sand/85 text-sm">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="block" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="block text-gold font-semibold">
            Contato
          </a>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <>
      <footer className="bg-night text-sand/60 border-t border-gold/20">
        <div className="mx-auto max-w-7xl px-5 py-14 grid gap-10 md:grid-cols-4 text-sm">
          <div>
            <img src={logoBranca.url} alt={LOGO_ALT} className="h-14 w-auto mb-4" />
            <p className="font-display text-sand text-base mb-1">Caldas &amp; Beghini Advogados Associados</p>
            <p className="text-sand/50">OAB/GO nº [nº da sociedade]</p>
          </div>
          <div>
            <p className="text-sand font-semibold mb-4">Áreas</p>
            <ul className="space-y-2">
              <li><a href="/#areas" className="hover:text-gold transition">Direito Imobiliário</a></li>
              <li><a href="/#areas" className="hover:text-gold transition">Direito Agrário</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sand font-semibold mb-4">Contato</p>
            <p className="mb-2">
              Rua Brasil, n.º 50, Sala 2-H<br />Setor Bueno, Goiânia - GO<br />CEP 74.215-070
            </p>
            <p className="mb-1"><a href={WHATSAPP} className="hover:text-gold transition">(62) 98218-4938</a></p>
            <p><a href="mailto:caldasebeghini@gmail.com" className="hover:text-gold transition">caldasebeghini@gmail.com</a></p>
          </div>
          <div>
            <p className="text-sand font-semibold mb-4">Instagram</p>
            <a href="https://www.instagram.com/caldasebeghini_oficial" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition">
              @caldasebeghini_oficial
            </a>
          </div>
        </div>
        <div className="border-t border-sand/10">
          <div className="mx-auto max-w-7xl px-5 py-6 text-xs text-sand/40 space-y-2">
            <p><a href="/politica-de-privacidade" className="hover:text-gold transition underline-offset-2 underline">Política de Privacidade</a></p>
            <p>Este site tem caráter meramente informativo e não constitui consulta jurídica, em observância ao Provimento 205/2021 da OAB.</p>
            <p>© 2026 Caldas &amp; Beghini Advogados Associados.</p>
          </div>
        </div>
      </footer>
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 bg-whatsapp/90 text-sand w-12 h-12 rounded-full flex items-center justify-center shadow-md hover:bg-whatsapp transition"
        aria-label="WhatsApp"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.750-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.750-.72 2-1.41.25-.69.25-1.280.17-1.41-.07-.13-.27-.2-.57-.35zM12 2a10 10 0 00-8.6 15.1L2 22l5.05-1.32A10 10 0 1012 2z" />
        </svg>
      </a>
    </>
  );
}
