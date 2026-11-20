import Image from "next/image";
import logoBabyDog from "@/public/logo-babydog.png";

/**
 * Logo oficial da Baby Dog (mascote + "BabyDog"), com fundo transparente.
 * Gerado por `scripts/gen-logo.js` a partir da arte da clínica.
 *
 * `next/image` recebe o import estático, então já conhece as dimensões
 * intrínsecas (900×222) e evita layout shift; a altura é controlada por
 * `className` e a largura acompanha via `w-auto`.
 *
 * `compacto` é a versão do header; sem ele, a do rodapé (um pouco maior).
 */
export function Logo({
  className = "",
  compacto = false,
}: {
  className?: string;
  compacto?: boolean;
}) {
  return (
    <Image
      src={logoBabyDog}
      alt="Baby Dog Centro Médico Veterinário"
      priority={compacto}
      className={`${compacto ? "h-12" : "h-14"} w-auto ${className}`}
    />
  );
}
