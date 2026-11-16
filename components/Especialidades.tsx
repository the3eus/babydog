import { especialidades, especialidadesSecao } from "@/lib/content";
import { IconeCheck } from "./icons";

/**
 * Lista as especialidades por nome, sem descrição por item — quem já sabe
 * que precisa de um oftalmologista, por exemplo, só quer confirmar que a
 * clínica tem. "Especialidades" em `atendimentos` (Atendimentos.tsx) já
 * cobre o conceito geral; esta seção detalha quais.
 */
export function Especialidades() {
  return (
    <section className="bg-surface-alt py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent-dark">
            {especialidadesSecao.sobrelinha}
          </p>
          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
            {especialidadesSecao.titulo}
          </h2>
          <p className="mt-3 leading-relaxed text-ink-soft">
            {especialidadesSecao.subtitulo}
          </p>
        </div>

        {/* Grade de cartões de mesma altura e largura: tudo alinhado em colunas.
            No celular (2 colunas), o último item ímpar ocupa a linha inteira. */}
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {especialidades.map((especialidade) => (
            <li
              key={especialidade}
              className="flex min-h-[4.5rem] items-center gap-3 rounded-2xl bg-white px-4 py-4 text-[0.95rem] font-semibold leading-snug text-ink shadow-sm ring-1 ring-brand/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-brand/25 max-md:last:odd:col-span-2 sm:px-5"
            >
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent-dark">
                <IconeCheck className="size-4" />
              </span>
              <span className="min-w-0 break-words">{especialidade}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
