import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EspecialidadeDetalhe } from "@/components/EspecialidadeDetalhe";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppFlutuante } from "@/components/WhatsAppFlutuante";
import { clinica, especialidades } from "@/lib/content";

export function generateStaticParams() {
  return especialidades.map((especialidade) => ({
    slug: especialidade.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const especialidade = especialidades.find((item) => item.slug === slug);
  if (!especialidade) return {};

  const titulo = `${especialidade.nome} em ${clinica.endereco.cidade}`;
  const descricao = `${especialidade.descricao} Atendimento na ${clinica.nome}, em ${clinica.endereco.cidade}.`;

  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: `/especialidades/${especialidade.slug}` },
    openGraph: { title: titulo, description: descricao },
  };
}

export default async function PaginaEspecialidade({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const especialidade = especialidades.find((item) => item.slug === slug);
  if (!especialidade) notFound();

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo" className="flex-1 pt-20">
        <EspecialidadeDetalhe especialidade={especialidade} />
      </main>

      <Footer />
      <WhatsAppFlutuante />
    </>
  );
}
