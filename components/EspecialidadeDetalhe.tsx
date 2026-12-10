import Image from "next/image";
import Link from "next/link";
import {
  clinica,
  especialidadesSecao,
  type Especialidade,
} from "@/lib/content";
import petloveLogo from "@/public/petlove-logo.png";
import { BotaoTelefone, BotaoWhatsApp } from "./CTA";
import { IconeSeta } from "./icons";

/**
 * Conteúdo de `/especialidades/[slug]` — uma página própria por
 * especialidade (ver `especialidades` em lib/content.ts), pra capturar
 * busca de cauda longa tipo "cardiologista veterinário Jundiaí" que o
 * grid genérico da home não consegue ranquear sozinho.
 */
export function EspecialidadeDetalhe({
  especialidade,
}: {
  especialidade: Especialidade;
}) {
  const mensagem = `Olá! Vim pelo site e gostaria de falar sobre ${especialidade.nome.toLowerCase()} para o meu pet.`;

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-2xl px-5 sm:px-6">
        <Link
          href="/#especialidades"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          <IconeSeta className="size-4 rotate-90" />
          Ver todas as especialidades
        </Link>

        <p className="mt-8 text-sm font-bold uppercase tracking-[0.14em] text-accent-dark">
          {especialidadesSecao.sobrelinha}
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
          {especialidade.nome}: atendimento veterinário especializado em{" "}
          {clinica.endereco.cidade}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          {especialidade.descricao}
        </p>

        {especialidade.petlove && (
          <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-petlove/[0.07] py-1.5 pl-3 pr-2.5 text-sm font-semibold text-petlove ring-1 ring-petlove/20">
            Atende pelo plano Petlove Saúde
            <Image src={petloveLogo} alt="" className="h-3.5 w-auto" />
          </p>
        )}

        <p className="mt-8 leading-relaxed text-ink-soft">
          {especialidadesSecao.subtitulo} Fale com a gente pelo WhatsApp ou por
          telefone antes de vir.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <BotaoWhatsApp
            origem={`especialidade_${especialidade.slug}`}
            mensagem={mensagem}
          />
          <BotaoTelefone origem={`especialidade_${especialidade.slug}`} />
        </div>
      </div>
    </section>
  );
}
