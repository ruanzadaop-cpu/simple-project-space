import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, AtSign, CheckCircle2, Gift, Handshake, ShieldCheck, Sparkles, UserRound } from "lucide-react";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  const [fullName, setFullName] = useState("");
  const [tiktokUser, setTiktokUser] = useState("");
  const [step, setStep] = useState<"invite" | "register" | "access">("invite");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fullName.trim() || !tiktokUser.trim()) return;
    setStep("access");
  }

  const firstName = fullName.trim().split(/\s+/)[0];
  const currentStep = step === "invite" ? 0 : step === "register" ? 1 : 2;

  return (
    <main className="welcome-shell relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12 text-white">
      <div className="welcome-glow welcome-glow-one" aria-hidden="true" />
      <div className="welcome-glow welcome-glow-two" aria-hidden="true" />
      <div className="welcome-grid" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-[500px]">
        <header className="mb-7 text-center animate-rise">
          <div className="brand-mark mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl">
            <span className="brand-mark-inner">B</span>
          </div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-200/80">
            <span className="status-dot" />
            Bcrypto Coin · Convite especial
          </div>
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-emerald-200">
            {step === "invite" ? "UMA OPORTUNIDADE PARA CONHECER" : step === "register" ? "SÓ MAIS UM PASSO" : "SEU CONVITE FOI CONCLUÍDO"}
          </p>
          <h1 className="text-4xl font-semibold tracking-[-0.045em] sm:text-[46px]">
            {step === "invite" ? <>Você recebeu um <span className="gold-text">convite especial!</span></> : step === "register" ? <>Vamos fazer seu <span className="gold-text">registro.</span></> : <>Seja bem-vindo, <span className="gold-text">{firstName}!</span></>}
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-white/55">
            {step === "invite"
              ? "Quero convidar você para conhecer a Bcrypto Coin e explorar a plataforma por conta própria."
              : step === "register"
                ? "Informe seu nome e seu usuário do TikTok para concluir esta etapa do convite."
                : "Seu registro foi concluído. Agora você pode seguir para conhecer a plataforma."}
          </p>
        </header>

        <div className="mb-5 flex items-center justify-center gap-2" aria-label="Progresso do convite: três etapas">
          {[0, 1, 2].map((index) => (
            <div key={index} className={"h-1.5 rounded-full transition-all duration-500 " + (currentStep === index ? "w-10 bg-amber-300" : index < currentStep ? "w-6 bg-emerald-300/70" : "w-6 bg-white/15")} />
          ))}
          <span className="ml-2 text-[10px] font-medium uppercase tracking-[0.16em] text-white/35">
            Etapa {String(currentStep + 1).padStart(2, "0")} / 03
          </span>
        </div>

        {step === "invite" && (
          <section className="welcome-panel invite-panel animate-rise-delay rounded-[26px] p-6 sm:p-8">
            <div className="invite-emblem mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl">
              <Gift className="h-8 w-8 text-amber-200" strokeWidth={1.5} />
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-white">Conheça a Bcrypto Coin.</p>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-white/55">
                Estou compartilhando meu convite para que você possa conhecer a plataforma e decidir se ela faz sentido para você.
              </p>
            </div>
            <div className="commission-note mt-6 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <div className="commission-icon mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                  <Handshake className="h-4 w-4 text-emerald-200" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Transparência sobre o convite</p>
                  <p className="mt-1 text-xs leading-5 text-white/55">
                    Ao participar pelo meu convite, você estará me ajudando a ganhar uma comissão. Essa comissão é destinada a mim; ela não representa uma promessa de ganho para você.
                  </p>
                </div>
              </div>
            </div>
            <button type="button" onClick={() => setStep("register")} className="welcome-primary-button group mt-6 flex h-[56px] w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold">
              Continuar com o convite
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <p className="mt-4 text-center text-[11px] text-white/30">
              Você seguirá para o registro antes de acessar a plataforma.
            </p>
          </section>
        )}

        {step === "register" && (
          <section className="welcome-panel animate-success rounded-[26px] p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">Seu cadastro</p>
                <p className="mt-1 text-xs text-white/40">Preencha os campos abaixo</p>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-200/70">
                <ShieldCheck className="h-4 w-4" /> Registro
              </div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="full-name" className="mb-2 block text-xs font-semibold tracking-wide text-white/75">NOME COMPLETO</label>
                <div className="welcome-input-wrap">
                  <UserRound className="welcome-input-icon" aria-hidden="true" />
                  <input id="full-name" name="fullName" type="text" autoComplete="name" placeholder="Digite seu nome completo" value={fullName} onChange={(event) => setFullName(event.target.value)} required minLength={3} className="welcome-input" />
                </div>
              </div>
              <div>
                <label htmlFor="tiktok-user" className="mb-2 block text-xs font-semibold tracking-wide text-white/75">USUÁRIO DO TIKTOK</label>
                <div className="welcome-input-wrap">
                  <AtSign className="welcome-input-icon" aria-hidden="true" />
                  <input id="tiktok-user" name="tiktokUser" type="text" autoComplete="username" placeholder="seuusuario" value={tiktokUser} onChange={(event) => setTiktokUser(event.target.value.replace(/^@+/, "").replace(/\s/g, ""))} required className="welcome-input" />
                </div>
                <p className="mt-2 text-[11px] text-white/35">Informe seu usuário sem espaços e sem o símbolo @.</p>
              </div>
              <button type="submit" className="welcome-primary-button group mt-2 flex h-[54px] w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold">
                Concluir cadastro
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
            <button type="button" onClick={() => setStep("invite")} className="mt-5 w-full text-center text-xs text-white/40 transition hover:text-white/70">
              Voltar ao convite
            </button>
          </section>
        )}

        {step === "access" && (
          <section className="welcome-panel success-panel animate-success rounded-[26px] p-7 text-center sm:p-9">
            <div className="success-icon mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full">
              <CheckCircle2 className="h-8 w-8 text-emerald-200" strokeWidth={1.6} />
            </div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
              <Sparkles className="h-3.5 w-3.5" /> Registro concluído
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-white">Tudo pronto, {firstName}.</h2>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-white/50">
              Agora é só tocar no botão abaixo para conhecer a Bcrypto Coin.
            </p>
            <div className="access-pointer mx-auto mt-7 flex w-fit flex-col items-center gap-1 text-amber-200">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Acesse por aqui</span>
              <ArrowDown className="h-6 w-6 animate-point-down" />
            </div>
            <a href="https://bcryptocoin.com" className="welcome-primary-button group mt-2 flex min-h-[58px] w-full items-center justify-center gap-2 rounded-xl px-4 text-center text-sm font-bold tracking-wide">
              ACESSAR BCRYPTO COIN
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="mt-4 text-[11px] text-white/30">Você será direcionado para bcryptocoin.com</p>
          </section>
        )}

        <footer className="mt-7 flex items-center justify-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/25">
          <Sparkles className="h-3 w-3" />
          Bcrypto Coin · Convite pessoal
        </footer>
      </div>
    </main>
  );
}
