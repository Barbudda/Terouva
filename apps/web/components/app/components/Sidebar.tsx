import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FolderOpen, List, Send, Settings } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import { cn } from "@app/lib/cn";
import { type BridgeState, getBridgeState, onBridgeState } from "@app/lib/extBridge";

export const NAV = [
  { to: "/", label: "Mes annonces", short: "Annonces", icon: List },
  { to: "/candidatures", label: "Mes candidatures", short: "Candidatures", icon: Send },
  { to: "/dossier", label: "Mon dossier", short: "Dossier", icon: FolderOpen },
  { to: "/reglages", label: "Réglages", short: "Réglages", icon: Settings },
];

/** État réel de la connexion avec l'extension Chrome (et non un simple « prêt »). */
export function useBridgeState(): BridgeState {
  const [state, setState] = useState<BridgeState>(getBridgeState);
  useEffect(() => onBridgeState(setState), []);
  return state;
}

export function ExtensionStatus() {
  const { connected, available: detected, error } = useBridgeState();
  // « En cours » seulement si l'extension est là et qu'aucune erreur n'est remontée.
  const available = detected && !error;
  const label = connected
    ? "Extension connectée"
    : available
      ? "Connexion en cours"
      : "Extension non connectée";
  return (
    <NavLink
      to="/surveillance"
      title="Voir l'état de la connexion avec l'extension Chrome"
      className={cn(
        "flex items-center gap-2 rounded-md text-sm transition-colors hover:bg-card",
        "min-h-11 px-3",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-2 shrink-0 rounded-full",
          connected ? "animate-breathe bg-good" : available ? "bg-warn" : "bg-field",
        )}
      />
      <span className={cn(connected ? "text-good" : "text-ink-2")}>{label}</span>
    </NavLink>
  );
}

function navClass(isActive: boolean) {
  return cn(
    "flex min-h-11 items-center gap-3 rounded-md px-3 text-[15px] transition-colors",
    isActive ? "bg-card font-semibold text-ink" : "text-ink-2 hover:bg-card/60 hover:text-ink",
  );
}

export function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-rule bg-paper-2 md:flex">
      <a href="/" className="flex items-center gap-2.5 px-6 pt-5 pb-6" title="Retour au site Terouva">
        <LogoMark />
        <span className="display text-[1.35rem] font-semibold leading-none tracking-tight text-ink">
          Terouva
        </span>
      </a>

      <nav aria-label="Navigation principale" className="flex-1 space-y-0.5 px-3">
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => navClass(isActive)}>
            <Icon size={18} strokeWidth={1.75} aria-hidden />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <p className="px-6 pb-6 text-sm leading-snug text-ink-3">Vos données restent sur cet appareil.</p>
    </aside>
  );
}

/** Sur téléphone : les quatre écrans en bas, sous le pouce. */
export function MobileNav() {
  return (
    <nav
      aria-label="Navigation principale"
      className="order-last grid shrink-0 grid-cols-4 border-t border-rule bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {NAV.map(({ to, short, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) =>
            cn(
              "flex h-16 flex-col items-center justify-center gap-1 text-xs transition-colors",
              isActive ? "font-bold text-ink [&>svg]:text-orange-titre" : "font-medium text-ink-2",
            )
          }
        >
          <Icon size={22} strokeWidth={1.75} aria-hidden />
          {short}
        </NavLink>
      ))}
    </nav>
  );
}
