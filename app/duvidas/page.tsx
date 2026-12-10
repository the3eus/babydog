import type { Metadata } from "next";
import { Duvidas } from "@/components/Duvidas";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppFlutuante } from "@/components/WhatsAppFlutuante";
import { clinica, duvidas } from "@/lib/content";

export const metadata: Metadata = {
  title: duvidas.titulo,
  description: `Tire suas dúvidas sobre horário de atendimento, agendamento e planos de saúde pet aceitos na ${clinica.nome}, em ${clinica.endereco.cidade}.`,
  alternates: { canonical: "/duvidas" },
};

/** Dado estruturado FAQPage — mesma pergunta/resposta exibida visualmente
 *  logo abaixo, via `<Duvidas />` (Google exige que reflita o conteúdo
 *  visível da página). */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: duvidas.itens.map((item) => ({
    "@type": "Question",
    name: item.pergunta,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.resposta,
    },
  })),
};

export default function PaginaDuvidas() {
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
        <h1 className="sr-only">{duvidas.titulo}</h1>
        <Duvidas />
      </main>

      <Footer />
      <WhatsAppFlutuante />

      <script
        type="application/ld+json"
        // Conteúdo estático, definido no próprio código (mesmo padrão do
        // schema VeterinaryCare em app/layout.tsx).
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
