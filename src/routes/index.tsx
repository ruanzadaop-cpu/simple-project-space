import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Check,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [fullName, setFullName] = useState("");
  const [tiktokUser, setTiktokUser] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fullName.trim() || !tiktokUser.trim()) return;
    setSubmitted(true);
  }

  return (
    <main className="welcome-shell relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12 text-white">
      <div className="welcome-glow welcome-glow-one" aria-hidden="true" />
      <div className="welcome-glow welcome-glow-two" aria-hidden="true" />
      <div className="welcome-grid" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-[480px]">
        <header className="mb-8 text-center animate-rise">
          <div className="brand-mark mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl">
            <span className="brand-mark-inner">B</span>
          </div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-200/80">
            <span className="status-dot" />
            Bcrypto Coin · Acesso oficial
          </div>
          <p className="mb-2 text-sm font-medium tracking-wide text-emerald-200">
            {submitted ? "SEU ACESSO ESTÁ PRONTO" : "É UM PRAZER TER VOCÊ AQUI"}
          </p>
          <h1 className="text-4xl font-semibold tracking-[-0.045em] sm:text-[46px]">
            {submitted ? (
              <>
                Seja bem-vindo,
                <span className="gold-text block">{fullName.trim().split(/\s+/)[0]}!</span>
              </>
            ) : (
              <>
                Seja <span className="gold-text">bem-vindo!</span>
              </>
            )}
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-white/55">
            {submitted
              ? "Seu registro foi concluído. Agora você pode seguir para a plataforma."
              : "Comece sua jornada com a gente. Preencha seus dados para liberar o próximo passo."}
          </p>
        </header>

        {!submitted ? (
          <section className="welcome-panel animate-rise-delay rounded-[26px] p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">Criar cadastro</p>
                <p className="mt-1 text-xs text-white/40">Leva menos de um minuto</p>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-200/70">
                <ShieldCheck className="h-4 w-4" />
                Registro
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="full-name" className="mb-2 block text-xs font-semibold tracking-wide text-white/75">
                  NOME COMPLETO
                </label>
                <div className="welcome-input-wrap">
                  <UserRound className="welcome-input-icon" aria-hidden="true" />
                  <input
                    id="full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Digite seu nome completo"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    required
                    minLength={3}
                    className="welcome-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="tiktok-user" className="mb-2 block text-xs font-semibold tracking-wide text-white/75">
                  USUÁRIO DO TIKTOK
                </label>
                <div className="welcome-input-wrap">
                  <AtSign className="welcome-input-icon" aria-hidden="true" />
                  <input
                    id="tiktok-user"
                    name="tiktokUser"
                    type="text"
                    autoComplete="username"
                    placeholder="seuusuario"
                    value={tiktokUser}
                    onChange={(event) =>
                      setTiktokUser(event.target.value.replace(/^@+/, "").replace(/\s/g, ""))
                    }
                    required
                    className="welcome-input"
                  />
                </div>
                <p className="mt-2 text-[11px] text-white/35">
                  Informe seu usuário sem espaços e sem o símbolo @.
                </p>
              </div>

              <button type="submit" className="welcome-primary-button group mt-2 flex h-[54px] w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold">
                Concluir cadastro
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 border-t border-white/[0.07] pt-5 text-[11px] text-white/35">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300/60" />
              Seus dados são utilizados para identificar seu cadastro.
            </div>
          </section>
        ) : (
          <section className="welcome-panel success-panel animate-success rounded-[26px] p-7 text-center sm:p-9">
            <div className="success-icon mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full">
              <CheckCircle2 className="h-8 w-8 text-emerald-200" strokeWidth={1.6} />
            </div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
              <Check className="h-3.5 w-3.5" />
              Cadastro concluído
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              Tudo certo por aqui.
            </h2>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-white/50">
              Olá, {fullName.trim().split(/\s+/)[0]}. Seu próximo passo é acessar a plataforma Bcrypto Coin.
            </p>
            <a
              href="https://bcryptocoin.com"
              className="welcome-primary-button group mt-8 flex h-[56px] w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold"
            >
              Acessar plataforma
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="mt-4 text-[11px] text-white/30">
              Você será direcionado para bcryptocoin.com
            </p>
          </section>
        )}

        <footer className="mt-7 flex items-center justify-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/25">
          <Sparkles className="h-3 w-3" />
          Bcrypto Coin · Experiência oficial
        </footer>
      </div>
    </main>
  );
}
