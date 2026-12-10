import type { Metadata } from "next";
import { Emergencia } from "@/components/Emergencia";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Localizacao } from "@/components/Localizacao";
import { WhatsAppFlutuante } from "@/components/WhatsAppFlutuante";
import { emergencia } from "@/lib/content";

export const metadata: Metadata = {
  title: emergencia.titulo,
  description: emergencia.subtitulo,
  alternates: { canonical: "/emergencia-24h" },
};

export default function PaginaEmergencia() {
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
        <Emergencia />
        <Localizacao />
      </main>

      <Footer />
      <WhatsAppFlutuante />
    </>
  );
}
