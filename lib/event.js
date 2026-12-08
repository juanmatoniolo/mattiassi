// Todos los datos del evento en un solo lugar: si cambia algo, se edita acá.

export const WHATSAPP_NUMBER = "5493456545758"; // +54 9 3456 54-5758
export const WHATSAPP_DISPLAY = "3456 54-5758";
export const MAPS_URL = "https://maps.app.goo.gl/HBajVenmBGK9C2tb9";

export const WA_LIST_URL =
  `https://wa.me/${WHATSAPP_NUMBER}?text=` +
  encodeURIComponent(
    "¡Hola! Quiero anotarme en la lista para el sábado 26/12 en el Campo de Mattiassi."
  );
export const WA_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const LINEUP = [
  { name: "DJ TODONE", time: "00:00 — 03:00" },
  { name: "DJ VALEE2K", time: "03:00 — HASTA QUE SALGA EL SOL", accent: true },
];

// Preventa: $10.000 hasta el domingo 13/12 inclusive.
// Desde el lunes 14/12 00:00 (hora Argentina, UTC-3 todo el año, sin horario de verano): $12.000.
export const PRESALE_END = Date.parse("2026-12-14T00:00:00-03:00");
export const PRICE_PRESALE = "$10.000";
export const PRICE_GENERAL = "$12.000";

export function getPricing(now = Date.now()) {
  const presale = now < PRESALE_END;
  return {
    presale,
    current: presale ? PRICE_PRESALE : PRICE_GENERAL,
    label: presale ? "PREVENTA" : "ENTRADA GENERAL",
  };
}
