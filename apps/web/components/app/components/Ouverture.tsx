import { LogoMark } from "@/components/ui/Logo";

/**
 * L'écran d'ouverture, à la place exacte du logo de la configuration : rien ne
 * saute quand elle arrive. Il sert dans le HTML du serveur, le temps que l'app
 * se charge, puis pendant la lecture des réglages.
 */
export function Ouverture() {
  return (
    <div role="status" className="app-root monde-papier h-dvh bg-paper text-ink">
      <div className="mx-auto w-full max-w-xl px-4 py-8 sm:py-14">
        <p className="inline-flex items-center gap-2.5">
          <LogoMark />
          <span className="display text-[1.35rem] font-semibold leading-none tracking-tight">Terouva</span>
        </p>
        <p className="mt-10 text-[15px] text-ink-2">Ouverture de Terouva…</p>
      </div>
    </div>
  );
}
