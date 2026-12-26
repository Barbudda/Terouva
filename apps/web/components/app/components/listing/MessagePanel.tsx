import { useEffect, useRef, useState } from "react";
import { Button } from "@app/components/ui/Button";
import { Textarea } from "@app/components/ui/Input";
import {
  getApplicationByListing,
  getListing,
  getSetting,
  updateListingStatus,
  upsertApplication,
} from "@app/lib/db";
import { generateMessage, TONE_LABELS } from "@app/lib/messageGen";
import { copyToClipboard, openExternal } from "@app/lib/tauri";
import { cn } from "@app/lib/cn";
import { useStore } from "@app/store/useStore";
import type { Listing, MessageTone } from "@app/types";

/** Délai avant d'enregistrer ce qui vient d'être tapé. */
const PAUSE = 600;

type Profile = ReturnType<typeof useStore.getState>["profile"];

/** Garde le message sans toucher au reste de la candidature. Une annonce supprimée entre-temps ne revient pas. */
async function enregistrer(listing_id: number, message: string, message_tone: MessageTone): Promise<boolean> {
  if (!(await getListing(listing_id))) return false;
  await upsertApplication({ listing_id, message, message_tone });
  return true;
}

/** Le message prêt, à relire, à copier et à envoyer soi-même. */
export function MessagePanel({
  listing,
  profile,
}: {
  listing: Listing;
  profile: NonNullable<Profile>;
}) {
  const refresh = useStore((s) => s.refreshListings);
  const [tone, setTone] = useState<MessageTone>("pro");
  const [message, setMessage] = useState<string>(() => generateMessage(listing, profile, "pro"));
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [savedLabel, setSavedLabel] = useState("");
  // Le texte vient de la personne (ou d'un brouillon gardé) : un ton ne le
  // remplace pas sans demander.
  const [retouche, setRetouche] = useState(false);
  const attente = useRef<{ minuteur: number; texte: string; ton: MessageTone } | null>(null);

  useEffect(() => {
    let present = true;
    void (async () => {
      const a = await getApplicationByListing(listing.id);
      // Sans brouillon, on part du ton choisi dans les Réglages.
      const parDefaut = ((await getSetting("default_message_tone")) as MessageTone | null) ?? "pro";
      if (!present) return;
      if (a?.message) {
        setMessage(a.message);
        setRetouche(true);
        setTone(a.message_tone ?? parDefaut);
      } else if (parDefaut !== "pro") {
        setTone(parDefaut);
        setMessage(generateMessage(listing, profile, parDefaut));
      }
    })().catch(() => {});
    return () => {
      present = false;
    };
    // L'annonce seule : relire à chaque rafraîchissement effacerait la saisie.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listing.id]);

  const oublierAttente = () => {
    if (attente.current) clearTimeout(attente.current.minuteur);
    attente.current = null;
  };

  // Ce qui est tapé se garde tout seul, y compris si l'on passe à une autre
  // annonce avant la fin du délai.
  const ecrire = (texte: string) => {
    setMessage(texte);
    setRetouche(true);
    oublierAttente();
    const minuteur = window.setTimeout(() => {
      attente.current = null;
      void enregistrer(listing.id, texte, tone).then((fait) => {
        if (!fait) return;
        setSavedLabel("Enregistré");
        setSavedAt(Date.now());
      });
    }, PAUSE);
    attente.current = { minuteur, texte, ton: tone };
  };

  useEffect(
    () => () => {
      const reste = attente.current;
      if (!reste) return;
      clearTimeout(reste.minuteur);
      attente.current = null;
      void enregistrer(listing.id, reste.texte, reste.ton);
    },
    [listing.id],
  );

  // Clic sur un ton = (re)génère le message ; recliquer le même ton donne une
  // autre variante de formulation. 100 % local, instantané.
  const regenerate = (newTone: MessageTone) => {
    if (retouche && !confirm("Remplacer votre texte par un nouveau message ?")) return;
    oublierAttente();
    setTone(newTone);
    setRetouche(false);
    setSavedAt(null);
    setMessage(generateMessage(listing, profile, newTone));
  };

  const saveDraft = async (label: string) => {
    oublierAttente();
    await enregistrer(listing.id, message, tone);
    setSavedLabel(label);
    setSavedAt(Date.now());
  };

  const copyMessage = async () => {
    await copyToClipboard(message);
    await saveDraft("Message copié");
  };

  // 1 clic : copie le message, enregistre le brouillon et ouvre l'annonce LBC.
  // L'envoi reste HUMAIN (coller + Envoyer) : principe non négociable de Terouva.
  const prepareAndContact = async () => {
    await copyToClipboard(message);
    await saveDraft("Message copié");
    await openExternal(listing.url);
  };

  const markSent = async () => {
    oublierAttente();
    await upsertApplication({
      listing_id: listing.id,
      message,
      message_tone: tone,
      status: "sent",
      sent_at: new Date().toISOString(),
    });
    await updateListingStatus(listing.id, "applied");
    await refresh();
    setSavedLabel("Candidature marquée comme envoyée");
    setSavedAt(Date.now());
  };

  return (
    <section aria-labelledby={`message-${listing.id}`}>
      <h3 id={`message-${listing.id}`} className="display text-2xl font-medium leading-tight text-ink">
        {listing.status === "applied" ? "Le message envoyé" : "Votre message est prêt"}
      </h3>
      {/* Avant le texte : le bouton doit se voir sans défiler, même sur un petit portable. */}
      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          size="lg"
          variant={listing.status === "applied" ? "secondary" : "primary"}
          className="flex-1 px-4"
          onClick={prepareAndContact}
          title="Copie le message et ouvre l'annonce. Il ne reste qu'à le coller et à l'envoyer."
        >
          Copier et ouvrir l'annonce
        </Button>
        <Button size="lg" variant="secondary" onClick={copyMessage}>
          Copier
        </Button>
      </div>
      <div role="group" aria-label="Ton du message" className="mt-5 flex flex-wrap gap-1.5">
        {(Object.keys(TONE_LABELS) as MessageTone[]).map((t) => (
          <button
            key={t}
            onClick={() => regenerate(t)}
            aria-pressed={tone === t}
            title={tone === t ? "Recliquez pour une autre formulation" : undefined}
            className={cn(
              "h-10 rounded-full border px-4 text-sm font-semibold transition-colors duration-150",
              tone === t ? "border-ink bg-ink text-paper" : "border-field text-ink-2 hover:border-ink hover:text-ink",
            )}
          >
            {TONE_LABELS[t]}
          </button>
        ))}
      </div>
      <Textarea
        rows={14}
        aria-label="Message de candidature"
        className="mt-4 rounded-lg border-rule px-5 py-4 font-serif text-base leading-normal [field-sizing:content]"
        value={message}
        onChange={(e) => ecrire(e.target.value)}
      />
      <div className="mt-2 flex flex-wrap items-center gap-1">
        {listing.status !== "applied" && (
          <Button size="sm" variant="ghost" onClick={markSent}>
            Je l'ai envoyé
          </Button>
        )}
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm text-good">
        {savedAt &&
          `${savedLabel} à ${new Date(savedAt).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`}
      </p>
    </section>
  );
}
