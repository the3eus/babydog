import Image from "next/image";
import Link from "next/link";
import { especialidades, especialidadesSecao } from "@/lib/content";
import { IconeCheck } from "./icons";
import petloveLogo from "@/public/petlove-logo.png";

/**
 * Lista as especialidades por nome, sem descrição por item — quem já sabe
 * que precisa de um oftalmologista, por exemplo, só quer confirmar que a
 * clínica tem. "Especialidades" em `atendimentos` (Atendimentos.tsx) já
 * cobre o conceito geral; esta seção detalha quais.
 *
 * Cartões com `petlove: true` ganham o selo "Atende Petlove" no topo. Os sem
 * selo reservam o mesmo espaço, para os nomes ficarem alinhados na grade.
 */
export function Especialidades() {
  return (
    <section
      id="especialidades"
      className="scroll-mt-24 bg-surface-alt py-20 lg:py-28"
    >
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

          {/* Legenda do selo */}
          <p className="mt-5 flex flex-wrap items-center gap-2.5 text-sm text-ink-soft">
            <SeloPetlove />
            <span>{especialidadesSecao.legendaPetlove}</span>
          </p>
        </div>

        {/* Celular: lista de 1 coluna, nome à esquerda e selo à direita — em
            2 colunas estreitas os nomes longos quebravam no meio da palavra.
            A partir de md: grade de cartões iguais, selo no topo. */}
        <ul className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-4 md:gap-4">
          {especialidades.map(({ nome, slug, petlove }) => (
            <li key={nome}>
              <Link
                href={`/especialidades/${slug}`}
                className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-sm ring-1 ring-brand/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-brand/25 md:flex-col md:items-stretch md:justify-start md:p-5"
              >
                {/* Espaço do selo. No md+ fica no topo e é reservado mesmo
                    sem selo, para os nomes alinharem; no celular vai para a
                    direita e some quando vazio. */}
                <div className="order-last flex shrink-0 items-center max-md:empty:hidden md:order-first md:h-6">
                  {petlove && <SeloPetlove />}
                </div>

                <div className="flex min-w-0 items-center gap-3">
                  <span className="hidden size-9 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent-dark sm:inline-flex">
                    <IconeCheck className="size-4" />
                  </span>
                  <span className="min-w-0 text-[0.95rem] font-semibold leading-snug text-ink">
                    {nome}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Selo "Atende Petlove": texto + logo oficial da Petlove, nas cores da marca.
 * O `alt` do logo completa a frase para leitores de tela ("Atende Petlove").
 */
function SeloPetlove() {
  return (
    <span className="inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full bg-petlove/[0.07] pl-2.5 pr-2 ring-1 ring-petlove/20">
      <span className="text-[0.7rem] font-semibold uppercase tracking-wide text-petlove">
        {especialidadesSecao.seloPetlove}
      </span>
      <Image src={petloveLogo} alt="Petlove" className="h-3.5 w-auto" />
    </span>
  );
}
