"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clinica, linkTelefone, navegacao } from "@/lib/content";
import { rastrear } from "@/lib/track";
import { useRolagemPassou } from "@/lib/use-scroll-passed";
import { BotaoWhatsApp } from "./CTA";
import { IconeFechar, IconeMenu, IconeTelefone } from "./icons";
import { Logo } from "./Logo";

export function Header() {
  const [aberto, setAberto] = useState(false);
  // Header fica sólido assim que a página sai do topo.
  const rolou = useRolagemPassou(16);

  // Com o menu aberto: trava o scroll do fundo e permite fechar com Esc
  useEffect(() => {
    if (!aberto) return;

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };

    const overflowOriginal = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", aoTeclar);

    return () => {
      document.body.style.overflow = overflowOriginal;
      window.removeEventListener("keydown", aoTeclar);
    };
  }, [aberto]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        rolou
          ? "bg-white/95 shadow-md shadow-brand/5 backdrop-blur-md"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <Link
          href="/#topo"
          className="shrink-0"
          aria-label={`${clinica.nomeCurto} — ir para o início`}
        >
          <Logo compacto />
        </Link>

        {/* Navegação em telas grandes. Breakpoint em `xl` (não `lg`): com 6
            itens + telefone + botão, `lg` (1024px) não tem largura
            suficiente e o texto quebrava linha dentro dos links. */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 xl:flex"
        >
          {navegacao.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-3 py-2 text-[0.95rem] font-medium text-ink-soft transition-colors hover:bg-brand-light hover:text-brand"
            >
              {item.rotulo}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={linkTelefone}
            onClick={() => rastrear("clique_telefone", { origem: "header" })}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 font-semibold text-brand transition-colors hover:bg-brand-light"
          >
            <IconeTelefone className="size-[1.15rem]" />
            {clinica.telefone.exibicao}
          </a>
          <BotaoWhatsApp
            origem="header"
            rotulo="Agendar"
            className="!min-h-[2.85rem] !px-5 text-[0.95rem]"
          />
        </div>

        {/* Botão do menu — a partir de `xl` vira o nav completo acima */}
        <button
          type="button"
          onClick={() => setAberto((v) => !v)}
          aria-expanded={aberto}
          aria-controls="menu-mobile"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          className="inline-flex size-11 items-center justify-center rounded-full text-brand transition-colors hover:bg-brand-light xl:hidden"
        >
          {aberto ? (
            <IconeFechar className="size-7" />
          ) : (
            <IconeMenu className="size-7" />
          )}
        </button>
      </div>

      {/* Painel do menu em telas menores que `xl` */}
      <div
        id="menu-mobile"
        hidden={!aberto}
        className="border-t border-brand-light bg-white xl:hidden"
      >
        <nav
          aria-label="Navegação principal"
          className="flex flex-col gap-1 px-5 py-4"
        >
          {navegacao.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setAberto(false)}
              className="rounded-2xl px-4 py-3.5 text-lg font-medium text-ink transition-colors hover:bg-brand-light hover:text-brand"
            >
              {item.rotulo}
            </Link>
          ))}

          <div className="mt-3 flex flex-col gap-2.5 border-t border-brand-light pt-4">
            <BotaoWhatsApp origem="menu_mobile" className="w-full" />
            <a
              href={linkTelefone}
              onClick={() => {
                rastrear("clique_telefone", { origem: "menu_mobile" });
                setAberto(false);
              }}
              className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 font-semibold text-brand ring-2 ring-brand/15 transition-all hover:ring-brand/35"
            >
              <IconeTelefone className="size-5" />
              {clinica.telefone.exibicao}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
