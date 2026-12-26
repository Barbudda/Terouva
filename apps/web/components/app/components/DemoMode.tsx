import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@app/components/ui/Button";
import { maybeNotifyHot } from "@app/components/listing/ingest";
import { DEMO_TOTAL } from "@app/lib/demo";
import { ensureNotificationPermission } from "@app/lib/tauri";
import { useDemoStore } from "@app/store/useDemoStore";

/** Intervalle entre deux arrivées d'annonces pendant la démonstration. */
const ARRIVAL_MS = 11_000;
/** La troisième, la bonne, arrive vite : c'est elle qui montre ce que fait l'app. */
const PREMIERE_MS = 4_000;
const DEPART = 2;

/**
 * Bandeau de la démonstration : rappelle en permanence que les annonces sont
 * des exemples, affiche l'avancement et permet de tout effacer. C'est aussi lui
 * qui fait arriver les annonces suivantes (monté une seule fois, dans la coque).
 */
export function DemoBanner() {
  const navigate = useNavigate();
  const active = useDemoStore((s) => s.active);
  const step = useDemoStore((s) => s.step);
  const ready = useDemoStore((s) => s.ready);
  const init = useDemoStore((s) => s.init);
  const next = useDemoStore((s) => s.next);
  const stop = useDemoStore((s) => s.stop);
  const [leaving, setLeaving] = useState(false);
  const [notifState, setNotifState] = useState<"unknown" | "askable" | "done">("unknown");

  // Le bandeau est le garde-fou de la démonstration : il doit apparaître même
  // si l'état n'a pas encore été lu ailleurs, sinon plus moyen d'en sortir.
  useEffect(() => {
    if (!ready) void init();
  }, [ready, init]);

  useEffect(() => {
    if (typeof Notification === "undefined") return;
    setNotifState(Notification.permission === "default" ? "askable" : "done");
  }, [active]);

  useEffect(() => {
    if (!active || step >= DEMO_TOTAL) return;
    const timer = window.setTimeout(async () => {
      const listing = await next();
      if (listing?.score != null) await maybeNotifyHot(listing, listing.score);
    }, step <= DEPART ? PREMIERE_MS : ARRIVAL_MS);
    return () => window.clearTimeout(timer);
  }, [active, step, next]);

  if (!active) return null;

  const done = step >= DEMO_TOTAL;

  const leave = async (thenSetUpReal: boolean) => {
    setLeaving(true);
    try {
      await stop({ thenSetUpReal });
      navigate("/");
    } finally {
      setLeaving(false);
    }
  };

  return (
    <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg bg-paper-2 py-1.5 pr-1.5 pl-4 text-sm">
      <p className="min-w-0 flex-1 basis-40 py-1 text-ink-2">
        <span className="font-bold text-ink">Démonstration.</span>{" "}
        {done ? "Les six annonces d'exemple sont là." : "Des annonces d'exemple arrivent sous vos yeux."}
      </p>
      <div className="flex items-center gap-1">
        {notifState === "askable" && !done && (
          <Button
            variant="ghost"
            size="sm"
            className="hidden md:inline-flex"
            onClick={async () => {
              await ensureNotificationPermission();
              setNotifState("done");
            }}
          >
            Activer les notifications
          </Button>
        )}
        {done && (
          <Button size="sm" disabled={leaving} onClick={() => void leave(true)}>
            {leaving ? "Effacement…" : "Passer aux vraies"}
          </Button>
        )}
        <Button
          variant="ghost"
          size="sm"
          disabled={leaving}
          title="Efface les annonces d'exemple"
          onClick={() => void leave(false)}
        >
          {leaving && !done ? "Effacement…" : "Quitter"}
        </Button>
      </div>
    </div>
  );
}
