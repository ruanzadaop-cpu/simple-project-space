import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AtSign, Check, Radio, UserRound } from "lucide-react";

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
    <main className="flex min-h-screen items-center justify-center bg-[#090b10] px-5 py-12 text-white">
      <div className="w-full max-w-md">
        <header className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
            <Radio className="h-5 w-5 text-fuchsia-400" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-400">
            Cadastro
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Criar perfil
          </h1>
          <p className="mt-2 text-sm leading-6 text-white/50">
            Informe seus dados para continuar.
          </p>
        </header>

        <section className="rounded-2xl border border-white/10 bg-[#11141c] p-6 shadow-2xl shadow-black/20 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="full-name"
                className="mb-2 block text-sm font-medium text-white/80"
              >
                Nome completo
              </label>
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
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
                  className="h-12 w-full rounded-lg border border-white/10 bg-[#0b0e14] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/30 hover:border-white/20 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="tiktok-user"
                className="mb-2 block text-sm font-medium text-white/80"
              >
                Usuário do TikTok
              </label>
              <div className="relative">
                <AtSign className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                <input
                  id="tiktok-user"
                  name="tiktokUser"
                  type="text"
                  autoComplete="username"
                  placeholder="seuusuario"
                  value={tiktokUser}
                  onChange={(event) => {
                    setTiktokUser(event.target.value.replace(/^@+/, "").replace(/\s/g, ""));
                    setSubmitted(false);
                  }}
                  required
                  className="h-12 w-full rounded-lg border border-white/10 bg-[#0b0e14] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/30 hover:border-white/20 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/15"
                />
              </div>
              <p className="mt-2 text-xs text-white/35">
                Digite apenas o nome de usuário, sem espaços.
              </p>
            </div>

            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center rounded-lg bg-fuchsia-600 px-4 text-sm font-semibold text-white transition hover:bg-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 focus:ring-offset-2 focus:ring-offset-[#11141c] active:bg-fuchsia-700"
            >
              Continuar
            </button>

            {submitted && (
              <p
                role="status"
                className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2.5 text-sm text-emerald-300"
              >
                <Check className="h-4 w-4 shrink-0" />
                Dados preenchidos. Cadastro pronto para a próxima etapa.
              </p>
            )}
          </form>
        </section>

        <p className="mt-5 text-center text-xs text-white/30">
          Preencha os dois campos para prosseguir.
        </p>
      </div>
    </main>
  );
}
