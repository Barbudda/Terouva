"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/**
 * Les quatre onglets du récit produit (`Etapes`), seule feuille client de la
 * section. La fenêtre de l'app arrive en enfant, rendue par le serveur ; ce
 * composant pose seulement l'étape active (`data-etape`) sur le panneau, et la
 * feuille accueil-etapes.css éclaire la zone correspondante.
 *
 * Les onglets avancent seuls : la barre de l'onglet actif est une animation
 * CSS de 5 s, et sa fin fait passer au suivant. Survol, focus ou section hors
 * de l'écran la mettent en pause ; un clic arrête la lecture pour de bon. En
 * mouvement réduit, la feuille retire l'animation : sans fin d'animation, rien
 * n'avance.
 */
export function EtapesOnglets({
  etapes,
  children,
}: {
  etapes: { nom: string; phrase: string }[];
  children: ReactNode;
}) {
  const [actif, setActif] = useState(0);
  const [arrete, setArrete] = useState(false);
  const [survol, setSurvol] = useState(false);
  const [visible, setVisible] = useState(false);
  const corps = useRef<HTMLDivElement>(null);
  const rangee = useRef<HTMLDivElement>(null);
  const onglets = useRef<(HTMLButtonElement | null)[]>([]);

  // Hors de l'écran, la lecture attend : on ne veut pas arriver sur l'étape 3.
  useEffect(() => {
    const el = corps.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Sur téléphone, la rangée défile pour garder l'onglet actif visible, sans
  // faire bouger la page (pas de scrollIntoView).
  useEffect(() => {
    const r = rangee.current;
    const o = onglets.current[actif];
    if (!r || !o || r.scrollWidth <= r.clientWidth) return;
    const decalage = o.getBoundingClientRect().left - r.getBoundingClientRect().left;
    r.scrollTo({ left: r.scrollLeft + decalage - 16, behavior: "smooth" });
  }, [actif]);

  const choisir = (i: number, focus = false) => {
    setActif(i);
    setArrete(true);
    if (focus) onglets.current[i]?.focus();
  };

  const clavier = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = etapes.length;
    const cible =
      e.key === "ArrowRight" ? (i + 1) % n
      : e.key === "ArrowLeft" ? (i - 1 + n) % n
      : e.key === "Home" ? 0
      : e.key === "End" ? n - 1
      : null;
    if (cible === null) return;
    e.preventDefault();
    choisir(cible, true);
  };

  return (
    <div
      ref={corps}
      className="etapes-corps"
      data-pause={arrete || survol || !visible || undefined}
      data-arrete={arrete || undefined}
      onMouseEnter={() => setSurvol(true)}
      onMouseLeave={() => setSurvol(false)}
      onFocus={() => setSurvol(true)}
      onBlur={() => setSurvol(false)}
    >
      <div ref={rangee} role="tablist" aria-label="Les quatre étapes" className="etapes-onglets">
        {etapes.map((etape, i) => (
          <button
            key={etape.nom}
            ref={(el) => {
              onglets.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`etape-onglet-${i}`}
            aria-selected={i === actif}
            aria-controls="etape-scene"
            tabIndex={i === actif ? 0 : -1}
            className="etape-onglet"
            onClick={() => choisir(i)}
            onKeyDown={(e) => clavier(e, i)}
          >
            <span className="etape-onglet-num" aria-hidden>
              {i + 1}
            </span>
            <span className="etape-onglet-titre">{etape.nom}</span>
            <span className="etape-onglet-phrase">{etape.phrase}</span>
            <span className="etape-onglet-piste" aria-hidden>
              {i === actif && (
                <span
                  key={actif}
                  className="etape-onglet-barre"
                  onAnimationEnd={() => setActif((actif + 1) % etapes.length)}
                />
              )}
            </span>
          </button>
        ))}
      </div>

      <div
        id="etape-scene"
        role="tabpanel"
        aria-labelledby={`etape-onglet-${actif}`}
        className="etape-scene"
        data-etape={actif}
      >
        {children}
      </div>
    </div>
  );
}
