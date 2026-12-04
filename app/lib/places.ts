/** Fictional-but-real training spots in Porto, for the manual place picker (03.1) and the quote map. */
export const PLACES = [
  { name: "Parque da Cidade", area: "Nevogilde", lat: 41.1689, lng: -8.6763 },
  { name: "Matosinhos beach", area: "Matosinhos", lat: 41.1771, lng: -8.6915 },
  { name: "Jardins do Palácio de Cristal", area: "Massarelos", lat: 41.1477, lng: -8.6254 },
  { name: "Parque Oriental", area: "Campanhã", lat: 41.1601, lng: -8.5719 },
  { name: "Marginal do Douro", area: "Foz do Douro", lat: 41.1478, lng: -8.6563 },
] as const

export const placeCoords = (name: string) => {
  const p = PLACES.find((x) => x.name === name) ?? PLACES[0]
  return { lat: p.lat, lng: p.lng }
}
