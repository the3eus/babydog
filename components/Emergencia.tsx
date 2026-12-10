import { emergencia } from "@/lib/content";
import { BotaoTelefone, BotaoWhatsApp } from "./CTA";
import { IconePata } from "./icons";

/**
 * Conteúdo principal de `/emergencia-24h`. Página própria (fora da home)
 * para capturar busca por "emergência veterinária Jundiaí" e "veterinário
 * 24 horas Jundiaí" — só repete fatos já confirmados em `emergencia`
 * (lib/content.ts), nada novo foi inventado.
 */
export function Emergencia() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-6">
        <p className="inline-flex items-center gap-2 rounded-full bg-accent-light px-4 py-2 text-sm font-semibold text-brand">
          <IconePata className="size-4 text-accent-dark" />
          {emergencia.sobrelinha}
        </p>

        <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
          {emergencia.titulo}
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          {emergencia.subtitulo}
        </p>

        <div className="mx-auto mt-8 max-w-xl space-y-4 text-left">
          {emergencia.paragrafos.map((paragrafo, indice) => (
            <p key={indice} className="leading-relaxed text-ink-soft">
              {paragrafo}
            </p>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <BotaoWhatsApp
            origem="emergencia_24h"
            rotulo={emergencia.ctaPrimario}
          />
          <BotaoTelefone
            origem="emergencia_24h"
            rotulo={emergencia.ctaSecundario}
          />
        </div>
      </div>
    </section>
  );
}
