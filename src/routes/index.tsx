import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Eye,
  Heart,
  MessageCircle,
  Radio,
  ShieldCheck,
  Sparkles,
  UserRound,
  Video,
  Waves,
} from "lucide-react";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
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

  function handleTikTokChange(value: string) {
    setTiktokUser(value.replace(/^@+/, "").replace(/\s/g, ""));
    setSubmitted(false);
  }

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#08090d] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-[-10rem] h-[32rem] w-[32rem] rounded-full bg-fuchsia-600/15 blur-[130px]" />
        <div className="absolute -right-40 bottom-[-12rem] h-[34rem] w-[34rem] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.06),transparent_38%)]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      </div>

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
        <a href="/" className="flex items-center gap-3" aria-label="Início">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.07] shadow-lg shadow-fuchsia-950/20">
            <Radio className="h-5 w-5 text-fuchsia-300" />
          </span>
          <span className="text-lg font-bold tracking-tight">LIVE<span className="text-fuchsia-400">ROOM</span></span>
        </a>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-3 py-2 text-xs font-medium text-white/65">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          Ambiente seguro
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-16 pt-8 sm:px-8 sm:pb-24 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-12 lg:pt-12">
        <div className="mx-auto w-full max-w-xl lg:mx-0">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-400/10 px-3.5 py-2 text-xs font-semibold tracking-[0.16em] text-rose-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-400" />
            </span>
            SUA PRÓXIMA LIVE COMEÇA AQUI
          </div>

          <h1 className="max-w-xl text-4xl font-black leading-[1.06] tracking-[-0.045em] sm:text-5xl lg:text-[3.65rem]">
            Entre no clima.
            <br />
            <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-cyan-200 bg-clip-text text-transparent">
              Prepare seu perfil.
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/55 sm:text-lg">
            Só precisamos de duas informações para identificar você e deixar
            tudo pronto para sua experiência ao vivo.
          </p>

          <div className="mt-9 rounded-[2rem] border border-white/10 bg-[#11131b]/90 p-5 shadow-[0_28px_100px_-35px_rgba(217,70,239,0.25)] backdrop-blur-xl sm:p-8">
            <div className="mb-7 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35">Etapa 01</p>
                <h2 className="mt-1 text-xl font-bold tracking-tight">Identifique seu perfil</h2>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-white/55">
                <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
                1 de 1
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="full-name" className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-white/80">
                  <UserRound className="h-4 w-4 text-fuchsia-300" />
                  Nome completo
                </label>
                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Digite seu nome completo"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value);
                    setSubmitted(false);
                  }}
                  required
                  minLength={3}
                  className="h-14 w-full rounded-2xl border border-white/10 bg-[#090b11] px-4 text-[15px] text-white outline-none transition placeholder:text-white/25 hover:border-white/20 focus:border-fuchsia-400/70 focus:ring-4 focus:ring-fuchsia-500/10"
                />
              </div>

              <div>
                <label htmlFor="tiktok-user" className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-white/80">
                  <Video className="h-4 w-4 text-cyan-200" />
                  Usuário do TikTok
                </label>
                <div className="flex h-14 items-center rounded-2xl border border-white/10 bg-[#090b11] px-4 transition hover:border-white/20 focus-within:border-cyan-300/70 focus-within:ring-4 focus-within:ring-cyan-400/10">
                  <span className="mr-1 text-base text-white/35">@</span>
                  <input
                    id="tiktok-user"
                    name="tiktokUser"
                    type="text"
                    autoComplete="username"
                    placeholder="seuusuario"
                    value={tiktokUser}
                    onChange={(event) => handleTikTokChange(event.target.value)}
                    required
                    className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-white/25"
                  />
                  {tiktokUser.trim() && <Check className="h-4 w-4 text-emerald-400" />}
                </div>
                <p className="mt-2 text-xs text-white/35">Informe seu @ sem espaços. Exemplo: seuusuario</p>
              </div>

              <button
                type="submit"
                className="group flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-pink-500 to-rose-500 px-5 text-sm font-bold text-white shadow-lg shadow-fuchsia-950/30 transition duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-fuchsia-500/20 focus:outline-none focus:ring-4 focus:ring-fuchsia-400/25 active:translate-y-0"
              >
                Continuar
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              {submitted && (
                <div role="status" className="flex items-start gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  Perfil preenchido! A próxima etapa poderá ser configurada em seguida.
                </div>
              )}
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 border-t border-white/[0.07] pt-5 text-xs text-white/35">
              <ShieldCheck className="h-3.5 w-3.5" />
              Seus dados são usados para identificar seu perfil nesta experiência.
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[31rem] lg:ml-auto">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-fuchsia-500/15 via-transparent to-cyan-400/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#11131b]/90 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-5">
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/25 to-cyan-400/20">
                  <Waves className="h-4 w-4 text-fuchsia-200" />
                </span>
                <div>
                  <p className="text-sm font-bold">Live Room</p>
                  <p className="text-[11px] text-white/35">Painel de transmissão</p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 rounded-lg border border-rose-400/20 bg-rose-400/10 px-2.5 py-1.5 text-[10px] font-bold tracking-widest text-rose-200">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                LIVE
              </span>
            </div>

            <div className="relative mt-4 flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(ellipse_at_50%_40%,rgba(217,70,239,0.22),transparent_48%),linear-gradient(145deg,#202034,#10131c_60%,#0b1720)]">
              <div className="absolute -left-12 top-8 h-36 w-36 rounded-full border border-fuchsia-300/15" />
              <div className="absolute -right-8 bottom-2 h-52 w-52 rounded-full border border-cyan-300/15" />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_35%,rgba(255,255,255,0.035)_50%,transparent_65%)]" />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/15 bg-white/[0.07] shadow-[0_0_70px_rgba(217,70,239,0.22)] backdrop-blur">
                <Radio className="h-11 w-11 text-fuchsia-200" strokeWidth={1.4} />
                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-4 border-[#171827] bg-rose-500">
                  <span className="h-2 w-2 rounded-full bg-white" />
                </span>
              </div>
              <p className="relative mt-5 text-sm font-semibold tracking-wide text-white/80">Sua transmissão começa aqui</p>
              <p className="relative mt-1 text-xs text-white/35">Prepare-se para entrar ao vivo</p>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-black/30 px-2.5 py-1.5 text-[10px] text-white/60 backdrop-blur">
                <Sparkles className="h-3 w-3 text-fuchsia-200" />
                Seu espaço, sua comunidade
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-3">
                <Eye className="h-4 w-4 text-cyan-200" />
                <p className="mt-3 text-sm font-bold">Público</p>
                <p className="mt-0.5 text-[10px] text-white/35">Sua audiência</p>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-3">
                <MessageCircle className="h-4 w-4 text-fuchsia-200" />
                <p className="mt-3 text-sm font-bold">Chat</p>
                <p className="mt-0.5 text-[10px] text-white/35">Interação ao vivo</p>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-3">
                <Heart className="h-4 w-4 text-rose-300" />
                <p className="mt-3 text-sm font-bold">Conexão</p>
                <p className="mt-0.5 text-[10px] text-white/35">Sua comunidade</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500/30 to-cyan-400/20">
                <UserRound className="h-4 w-4 text-white/80" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold">{fullName.trim() || "Seu nome aparecerá aqui"}</p>
                <p className="mt-0.5 truncate text-[11px] text-white/35">@{tiktokUser || "seuusuario"}</p>
              </div>
              <span className="rounded-lg bg-emerald-400/10 px-2 py-1 text-[10px] font-semibold text-emerald-300">Perfil</span>
            </div>
          </div>
          <p className="relative mt-5 text-center text-xs text-white/30">
            Uma experiência pensada para quem gosta de estar ao vivo.
          </p>
        </div>
      </section>
    </main>
  );
}
