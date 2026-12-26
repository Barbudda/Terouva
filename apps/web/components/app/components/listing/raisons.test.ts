import { describe, expect, it } from "vitest";
import { scoreListing } from "@terouva/core/scoring";
import type { Listing, SearchProfile } from "@terouva/core/types";
import { lireRaison, verdict } from "./raisons";

const annonce = (o: Partial<Listing>): Listing =>
  ({
    id: 1, title: "T2 avec balcon", price: 890, surface: 42, rooms: 2, city: "Lyon 4e",
    postal_code: "69004", furnished: 0, property_type: "Appartement",
    description: "Au 3e étage avec ascenseur, balcon.", publisher_type: "private",
    published_at: new Date().toISOString(), discovered_at: new Date().toISOString(), ...o,
  }) as Listing;

const recherche = (o: Partial<SearchProfile> = {}): SearchProfile =>
  ({
    id: 1, name: "Lyon", city: "Lyon", price_max: 950, surface_min: 30, rooms_min: 2,
    furnished: "no", property_type: "apartment", keywords_must: "balcon, lumineux",
    keywords_exclude: null, neighborhoods: null, must_have_elevator: 1, must_have_balcony: 1,
    must_have_parking: 1, must_have_cave: 0, floor_min: null, floor_max: null, ...o,
  }) as SearchProfile;

const juger = (a: Partial<Listing>, r?: Partial<SearchProfile>) =>
  scoreListing(annonce(a), recherche(r)).reasons;

describe("raisons lisibles", () => {
  it("traduit toutes les règles que le moteur peut écrire", () => {
    const il_y_a = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString();
    const cas = [
      juger({}),
      juger({ price: 1080, surface: 28, rooms: 1, city: "Bron", property_type: "Maison", furnished: 1 }),
      juger({ published_at: il_y_a(6) }, { neighborhoods: "Croix-Rousse", floor_min: 5 }),
      juger({ published_at: il_y_a(30), postal_code: "69004" }, { neighborhoods: "69004", floor_max: 1 }),
      juger({ published_at: il_y_a(200) }, { floor_min: 1, keywords_exclude: "balcon" }),
      juger({ published_at: null, description: null, price: null }),
      juger({ description: null, city: null, rooms: null, furnished: null, property_type: null }),
    ];
    for (const r of cas)
      for (const regle of [...r.positive, ...r.negative])
        expect(lireRaison(regle).titre, regle).not.toBe(regle);
  });

  it("dit pourquoi une annonce est écartée, avec le point le plus lourd", () => {
    expect(verdict(juger({}, { must_have_parking: 0 })).text).toBe("Vaut le coup");
    expect(verdict(juger({ price: 1300, city: "Bron" })).text).toBe("Hors budget");
    expect(verdict(juger({ surface: 18, rooms: 1, description: "Studio." })).text).toBe("Trop petit");
  });
});
