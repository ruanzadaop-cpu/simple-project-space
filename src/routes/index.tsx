import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  return (
    <main className="welcome-shell landing-shell relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-10 text-white">
      <div className="welcome-glow welcome-glow-one" aria-hidden="true" />
      <div className="welcome-glow welcome-glow-two" aria-hidden="true" />
      <div className="welcome-grid" aria-hidden="true" />
      <div className="landing-orbit landing-orbit-one" aria-hidden="true" />
      <div className="landing-orbit landing-orbit-two" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex w-full max-w-[560px] flex-col items-center text-center">
        <header className="mb-8 animate-rise">
          <div className="brand-mark mx-auto mb-6 flex h-[68px] w-[68px] items-center justify-center rounded-[22px]">
            <span className="brand-mark-inner">B</span>
          </div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-emerald-100/80">
            <span className="status-dot" />
            Bem-vindo à Bcrypto Coin
          </div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-200/75">Seu próximo destino começa aqui</p>
          <h1 className="text-[42px] font-semibold leading-[1.08] tracking-[-0.055em] sm:text-[58px]">
            Boas-vindas à<br /><span className="gold-text">Bcrypto Coin.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[390px] text-[15px] leading-7 text-white/55 sm:text-base">
            Descubra a plataforma Bcrypto Coin. Toque no botão abaixo e siga diretamente para conhecer.
          </p>
        </header>

        <section className="landing-card animate-rise-delay w-full rounded-[30px] px-5 pb-7 pt-7 sm:px-9 sm:pb-9 sm:pt-9">
          <div className="landing-coin-scene relative mx-auto mb-6 flex h-[142px] w-[142px] items-center justify-center rounded-full">
            <div className="landing-coin-halo" />
            <div className="landing-coin-ring landing-coin-ring-one" />
            <div className="landing-coin-ring landing-coin-ring-two" />
            <div className="landing-coin relative flex h-[94px] w-[94px] items-center justify-center rounded-full">
              <span className="landing-coin-letter">B</span>
              <span className="landing-coin-spark">✦</span>
            </div>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/45">A plataforma está a um toque</p>
          <div className="landing-pointer mx-auto mt-3 flex flex-col items-center text-amber-200" aria-hidden="true">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">É só clicar aqui</span>
            <div className="mt-1 flex items-center gap-2">
              <ArrowDown className="h-5 w-5 animate-point-down" />
              <span className="landing-hands">👇 👇</span>
              <ArrowDown className="h-5 w-5 animate-point-down" />
            </div>
          </div>
          <a
            href="https://bcryptocoin.com"
            className="landing-cta group relative mt-4 flex min-h-[66px] w-full items-center justify-center gap-3 overflow-hidden rounded-2xl px-5 text-sm font-extrabold tracking-[0.09em] sm:text-base"
            aria-label="Acessar a plataforma Bcrypto Coin"
          >
            <span className="landing-cta-shine" aria-hidden="true" />
            <span className="relative z-10">ACESSAR PLATAFORMA</span>
            <ArrowUpRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
          <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-white/35">
            <Sparkles className="h-3.5 w-3.5 text-amber-200/70" />
            Você será direcionado diretamente para bcryptocoin.com
          </div>
        </section>

        <footer className="mt-7 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-white/25">
          <span className="h-px w-7 bg-white/15" />
          Bcrypto Coin
          <span className="h-px w-7 bg-white/15" />
        </footer>
      </div>
    </main>
  );
}
