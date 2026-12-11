import type { PlaceKind } from "./activity-places"

/**
 * Fictional-but-real training spots in Porto, for the manual place picker (03.1) and the quote map.
 * `kind` says what the place is like and `nearWater` whether the sea or the river is within reach
 * (lib/activity-places uses both to sort activities and to rule out water ones far from water).
 */
export const PLACES: readonly { name: string; area: string; lat: number; lng: number; kind: PlaceKind; nearWater: boolean }[] = [
  { name: "Parque da Cidade", area: "Nevogilde", lat: 41.1689, lng: -8.6763, kind: "park", nearWater: true },
  { name: "Matosinhos beach", area: "Matosinhos", lat: 41.1771, lng: -8.6915, kind: "beach", nearWater: true },
  { name: "Jardins do Palácio de Cristal", area: "Massarelos", lat: 41.1477, lng: -8.6254, kind: "park", nearWater: false },
  { name: "Parque Oriental", area: "Campanhã", lat: 41.1601, lng: -8.5719, kind: "park", nearWater: false },
  { name: "Marginal do Douro", area: "Foz do Douro", lat: 41.1478, lng: -8.6563, kind: "waterfront", nearWater: true },
]

export const placeCoords = (name: string) => {
  const p = PLACES.find((x) => x.name === name) ?? PLACES[0]
  return { lat: p.lat, lng: p.lng }
}
