import { useState } from "react";
import { LogoMark } from "@/components/ui/Logo";
import { Button } from "@app/components/ui/Button";
import { Field, Input } from "@app/components/ui/Input";
import { createSearchProfile, setSetting, updateUserProfile } from "@app/lib/db";
import { buildLbcSearchUrlAsync } from "@app/lib/lbcUrl";
import { useDemoStore } from "@app/store/useDemoStore";

const STEP_TITLES = ["Votre profil", "Votre recherche", "Vos annonces"];

/**
 * Assistant de premier lancement (3 écrans), sans jargon. Qui veut voir avant de
 * se présenter passe par la démonstration, proposée sous le premier écran. Écrit le profil
 * + une première recherche en DB, puis pose le flag `onboarded`.
 */
export function Onboarding({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [demo, setDemo] = useState(false);
  const startDemo = useDemoStore((s) => s.start);
  const voirDemo = async () => {
    setDemo(true);
    try {
      await startDemo(); // l'app s'ouvre d'elle-même (voir App.tsx)
    } finally {
      setDemo(false);
    }
  };

  // Étape 1 : profil express
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [situation, setSituation] = useState("");
  const [income, setIncome] = useState("");
  const [guarantors, setGuarantors] = useState("");

  // Étape 2 : première recherche
  const [city, setCity] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [surfaceMin, setSurfaceMin] = useState("");
  const [lbcUrl, setLbcUrl] = useState("");

  const finish = async () => {
    setSaving(true);
    try {
      await updateUserProfile({
        first_name: firstName || null,
        last_name: lastName || null,
        phone: phone || null,
        situation: situation || null,
        income_monthly: income ? Number(income) : null,
        guarantors: guarantors || null,
      });
      if (city || priceMax || surfaceMin || lbcUrl) {
        // Si l'utilisateur n'a pas collé d'URL, on la construit depuis ses critères
        // (géocodage de la ville inclus). Plus besoin de coller quoi que ce soit.
        let url = lbcUrl || null;
        if (!url && city) {
          try {
            url = await buildLbcSearchUrlAsync({
              city,
              radius_km: null,
              price_max: priceMax ? Number(priceMax) : null,
              surface_min: surfaceMin ? Number(surfaceMin) : null,
              rooms_min: null,
              furnished: "any",
              property_type: "any",
              keywords_must: null,
            });
          } catch {
            /* géocodage indisponible → on crée la recherche sans URL */
          }
        }
        await createSearchProfile({
          name: city ? `Recherche ${city}` : "Ma recherche",
          city: city || null,
          price_max: priceMax ? Number(priceMax) : null,
          surface_min: surfaceMin ? Number(surfaceMin) : null,
          lbc_search_url: url,
          is_active: 1,
        });
      }
      await setSetting("onboarded", "1");
      onDone();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="app-root monde-papier app-scroll h-dvh overflow-y-auto bg-paper text-ink">
      <div className="mx-auto w-full max-w-xl px-4 py-8 sm:py-14">
        <a href="/" className="inline-flex items-center gap-2.5" title="Retour au site Terouva">
          <LogoMark />
          <span className="display text-[1.35rem] font-semibold leading-none tracking-tight">
            Terouva
          </span>
        </a>

        <ol className="mt-10 grid grid-cols-3 gap-2" aria-label="Étapes">
          {STEP_TITLES.map((t, i) => (
            <li key={t} aria-current={i === step ? "step" : undefined}>
              <span className={"block h-1.5 rounded-full " + (i <= step ? "bg-action" : "bg-rule")} />
              <span
                className={
                  "mt-2 block text-sm " + (i === step ? "font-medium text-ink" : "text-ink-3")
                }
              >
                {i + 1}. {t}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-6 rounded-xl border border-rule bg-card p-5 sm:p-8">
          {step === 0 && (
            <div className="space-y-5">
              <div>
                <h1 className="display text-3xl sm:text-4xl font-medium leading-tight">
                  Bienvenue. Qui êtes-vous ?
                </h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
                  Ces informations servent à préparer vos messages de candidature. Elles restent
                  sur cet appareil.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Prénom">
                  <Input
                    name="prenom"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </Field>
                <Field label="Nom">
                  <Input
                    name="nom"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </Field>
                <Field label="Téléphone">
                  <Input
                    type="tel"
                    name="telephone"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </Field>
                <Field label="Revenus nets par mois (€)">
                  <Input
                    type="number"
                    name="revenus"
                    inputMode="numeric"
                    min={0}
                    value={income}
                    onChange={(e) => setIncome(e.target.value)}
                  />
                </Field>
                <Field label="Situation">
                  <Input
                    name="situation"
                    placeholder="Par exemple : salarié en CDI"
                    value={situation}
                    onChange={(e) => setSituation(e.target.value)}
                  />
                </Field>
                <Field label="Garant">
                  <Input
                    name="garant"
                    placeholder="Par exemple : parents, Visale"
                    value={guarantors}
                    onChange={(e) => setGuarantors(e.target.value)}
                  />
                </Field>
              </div>
              <p className="text-sm text-ink-3">
                Vous pouvez laisser des champs vides et les compléter plus tard.
              </p>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h1 className="display text-3xl sm:text-4xl font-medium leading-tight">
                  Que cherchez-vous ?
                </h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
                  Une première recherche. Vous pourrez en ajouter d'autres ensuite.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Ville">
                  <Input
                    name="ville"
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </Field>
                <Field label="Loyer maximum (€)">
                  <Input
                    type="number"
                    name="loyer-max"
                    inputMode="numeric"
                    min={0}
                    value={priceMax}
                    onChange={(e) => setPriceMax(e.target.value)}
                  />
                </Field>
                <Field label="Surface minimum (m²)">
                  <Input
                    type="number"
                    name="surface-min"
                    inputMode="numeric"
                    min={0}
                    value={surfaceMin}
                    onChange={(e) => setSurfaceMin(e.target.value)}
                  />
                </Field>
              </div>
              <Field
                label="Adresse de votre recherche Leboncoin (facultatif)"
                hint="Vous pouvez laisser vide : Terouva prépare la recherche à partir de la ville et du loyer. Collez une adresse seulement si vous avez déjà une recherche précise sur Leboncoin."
              >
                <Input
                  type="url"
                  name="adresse-recherche"
                  placeholder="https://www.leboncoin.fr/recherche?…"
                  value={lbcUrl}
                  onChange={(e) => setLbcUrl(e.target.value)}
                />
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h1 className="display text-3xl sm:text-4xl font-medium leading-tight">
                  Faites venir vos annonces
                </h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
                  Deux façons, au choix. Terouva les trie et prépare vos messages.
                </p>
              </div>
              <ul className="divide-y divide-rule text-[15px] leading-relaxed text-ink-2">
                <li className="pb-4">
                  <p className="font-bold text-ink">Depuis Leboncoin</p>
                  Un bouton à glisser une fois dans vos favoris. Ouvrez votre recherche, cliquez
                  dessus, collez : la page entière est triée.
                </li>
                <li className="pt-4">
                  <p className="font-bold text-ink">Par e-mail</p>
                  Activez l'alerte de votre recherche Leboncoin, puis collez ici l'e-mail reçu.
                </li>
              </ul>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-rule pt-5">
            <Button
              variant="ghost"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className={step === 0 ? "invisible" : undefined}
            >
              Retour
            </Button>
            {step < 2 ? (
              <Button onClick={() => setStep((s) => s + 1)}>Continuer</Button>
            ) : (
              <Button onClick={finish} disabled={saving}>
                {saving ? "Enregistrement…" : "Commencer"}
              </Button>
            )}
          </div>
        </div>

        {step === 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-1">
            <p className="text-[15px] text-ink-2">Envie de voir avant de vous présenter ?</p>
            <Button variant="secondary" disabled={demo} onClick={() => void voirDemo()}>
              {demo ? "Préparation…" : "Voir la démonstration"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
