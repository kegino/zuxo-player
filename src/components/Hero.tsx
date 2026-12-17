import { Star, ShieldCheck, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-16">
      <img
        src={heroBg}
        alt="Zuxo Player — O melhor reprodutor IPTV com filmes, séries e canais em 4K sem travar"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
      />
      {/* Overlays para contraste perfeito dos botões e textos */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/90 via-background/60 to-background" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/70 via-transparent to-background/70" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-black/25" aria-hidden="true" />

      <div className="container-page relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-20 text-center sm:py-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-semibold text-cyan-300 backdrop-blur-md shadow-sm">
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
          Servidores 2026 Online — Teste do Zuxo Player Liberado
        </div>

        <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl">
          Zuxo Player — <span className="gradient-text">IPTV sem travar</span>
          <span className="block text-foreground mt-1">+35.000 Canais em 4K</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-300 sm:text-xl font-normal leading-relaxed">
          Assista a filmes de cinema, séries completas e futebol ao vivo com tecnologia anti-congelamento no{" "}
          <strong className="text-white font-semibold">Zuxo Player</strong>. Compatível com Smart TV, TV Box, TV Stick, celular e computador.
        </p>

        {/* Botões com destaque visual máximo e alto contraste */}
        <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:gap-4 w-full max-w-md justify-center">
          <WhatsAppButton
            keyword="Teste Grátis Zuxo Player"
            label="Solicitar Teste Grátis"
            variant="whatsapp"
            size="lg"
            className="w-full sm:w-auto text-base font-bold"
          />
          <WhatsAppButton
          href={CHECKOUT_URL}
            keyword="Assinatura Zuxo Player"
            label="Ver Planos e Assinar"
            variant="primary"
            size="lg"
            className="w-full sm:w-auto text-base font-bold"
          />
        </div>

        <div className="mt-8 flex flex-col items-center gap-2">
          <p className="text-sm text-muted-foreground">
            Ativação imediata em 2 telas e teste grátis de 4h no <strong className="text-foreground">Zuxo Player</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
