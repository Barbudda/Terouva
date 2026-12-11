"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { MessageExemple } from "@/lib/exemples";

/**
 * La feuille interactive de `Messages` : trois pastilles de ton au-dessus
 * d'une seule grande lettre. Les trois lettres sont rendues côté serveur (les
 * inactives en `hidden`) : leur texte est dans le HTML, le clic ne fait que
 * changer laquelle se voit. Onglets ARIA : flèches gauche et droite, Début, Fin.
 */
export function MessagesTons({ lettres, depart }: { lettres: MessageExemple[]; depart: number }) {
  const [actif, setActif] = useState(depart);
  const base = useId();
  const boutons = useRef<(HTMLButtonElement | null)[]>([]);

  function clavier(e: KeyboardEvent<HTMLDivElement>) {
    const n = lettres.length;
    const cible =
      e.key === "ArrowRight" ? (actif + 1) % n
      : e.key === "ArrowLeft" ? (actif - 1 + n) % n
      : e.key === "Home" ? 0
      : e.key === "End" ? n - 1
      : null;
    if (cible === null) return;
    e.preventDefault();
    setActif(cible);
    boutons.current[cible]?.focus();
  }

  return (
    <div className="messages-scene">
      <div role="tablist" aria-label="Ton du message" className="messages-tons" onKeyDown={clavier}>
        {lettres.map((m, i) => (
          <button
            key={m.annonce}
            ref={(b) => {
              boutons.current[i] = b;
            }}
            type="button"
            role="tab"
            id={`${base}-onglet-${i}`}
            aria-selected={i === actif}
            aria-controls={`${base}-lettre-${i}`}
            tabIndex={i === actif ? 0 : -1}
            onClick={() => setActif(i)}
            className="messages-ton"
          >
            {m.ton}
          </button>
        ))}
      </div>

      {lettres.map((m, i) => (
        <article
          key={m.annonce}
          role="tabpanel"
          id={`${base}-lettre-${i}`}
          aria-labelledby={`${base}-onglet-${i}`}
          hidden={i !== actif}
          className="messages-lettre"
        >
          <header className="flex items-baseline justify-between gap-4">
            <span className="truncate text-[18px] font-extrabold tracking-[-0.01em] text-ink">
              {expediteur(m.texte)}
            </span>
            <span className="etiquette-section shrink-0">Ton {m.ton.toLowerCase()}</span>
          </header>
          {/* Un paragraphe par bloc, à 8 px d'écart au lieu d'une ligne blanche. */}
          <div className="messages-texte">
            {m.texte.split("\n\n").map((bloc, j, blocs) => (
              <p key={bloc} className="whitespace-pre-line">
                {bloc}
                {/* Le curseur au bout de la signature : la lettre vient d'être écrite. */}
                {j === blocs.length - 1 && <span className="curseur" aria-hidden />}
              </p>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

/** « Cordialement,\nCamille Martin\n06… » : le nom est la ligne qui suit la formule. */
function expediteur(texte: string) {
  const dernier = texte.split("\n\n").at(-1) ?? "";
  return dernier.split("\n")[1] ?? "";
}
