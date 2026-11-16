import { Atendimentos } from "@/components/Atendimentos";
import { Contato } from "@/components/Contato";
import { Especialidades } from "@/components/Especialidades";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Localizacao } from "@/components/Localizacao";
import { Sobre } from "@/components/Sobre";
import { WhatsAppFlutuante } from "@/components/WhatsAppFlutuante";

/**
 * Ordem das seções na página.
 *
 *   Hero, Sobre, Contato, Especialidades, Atendimentos, Localização
 *
 * Removidas a pedido: Como funciona, Depoimentos, Dúvidas, Diferenciais e
 * Estrutura (os componentes continuam em `components/`, só não são usados).
 */
export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo" className="flex-1">
        <Hero />
        <Sobre />
        <Contato />
        <Especialidades />
        <Atendimentos />
        <Localizacao />
      </main>

      <Footer />
      <WhatsAppFlutuante />
    </>
  );
}
