import { ImageResponse } from "next/og";
import { ACCENT, INK, INK_2, Marque, PAPER, RULE_FORT, domaineAffiche, polices } from "@/lib/og";

export const alt = "Terouva · Trouvez votre logement sans y passer vos journées";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const VERT = "#4fd1a5";
const VERT_FOND = "#0f2a22";

/**
 * L'image de partage de l'accueil : la promesse, et le verdict que
 * l'app pose sur une bonne annonce (les verts de `globals.css`). Les polices sont
 * lues depuis le dépôt : l'image est générée au build, sans appel réseau.
 */
export default async function OG() {
  const [fraunces, archivo] = await polices();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: PAPER,
          color: INK,
          padding: "72px 80px",
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <Marque taille={56} />
          <div style={{ fontFamily: "Fraunces", fontSize: "42px", letterSpacing: "-0.03em" }}>Terouva</div>
        </div>

        <div style={{ display: "flex", marginTop: "auto", alignItems: "flex-end", gap: "48px" }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div
              style={{
                fontFamily: "Fraunces",
                fontSize: "80px",
                lineHeight: 0.98,
                letterSpacing: "-0.025em",
                maxWidth: "860px",
                display: "flex",
              }}
            >
              Trouvez votre logement sans y passer vos journées.
            </div>
            <div
              style={{
                fontSize: "27px",
                color: INK_2,
                marginTop: "26px",
                maxWidth: "820px",
                lineHeight: 1.35,
              }}
            >
              Les annonces qui vous correspondent, avec un message prêt à envoyer.
              Tout reste sur votre ordinateur.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              background: VERT_FOND,
              color: VERT,
              borderRadius: "999px",
              padding: "16px 28px",
              fontSize: "28px",
            }}
          >
            Vaut le coup
          </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "40px",
            paddingTop: "22px",
            borderTop: `1px solid ${RULE_FORT}`,
            fontSize: "24px",
            color: INK_2,
          }}
        >
          <div>{domaineAffiche()}</div>
          <div style={{ color: ACCENT }}>Ouverture par vagues</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: fraunces, weight: 400, style: "normal" },
        { name: "Archivo", data: archivo, weight: 400, style: "normal" },
      ],
    },
  );
}
