// Todos los datos del evento en un solo lugar: si cambia algo, se edita acá.

export const WHATSAPP_NUMBER = "5493456545758"; // +54 9 3456 54-5758
export const WHATSAPP_DISPLAY = "3456 54-5758";
// Ubicación del campo (sacada del link https://maps.app.goo.gl/HBajVenmBGK9C2tb9).
export const PLACE = { lat: -30.7418789, lng: -57.9403985 };
// "Cómo llegar" de Google Maps: sin origen, así arranca desde la ubicación actual de la persona.
// En el celular abre la app de Google Maps directo con el recorrido.
export const MAPS_URL = `https://www.google.com/maps/dir/?api=1&destination=${PLACE.lat},${PLACE.lng}&travelmode=driving`;

export const WA_LIST_URL =
  `https://wa.me/${WHATSAPP_NUMBER}?text=` +
  encodeURIComponent(
    "Hola! Quiero anotarme en la lista para el sábado 2/1 en el Campo de Mattiassi."
  );
export const WA_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const LINEUP = [
  { name: "DJ TODONE", from: "00:00", to: "03:00", role: "Abre la noche" },
  { name: "MAYKOL", from: "03:00", to: "Amanecer", role: "Toca hasta que salga el sol", accent: true },
];

// Horario Argentina: UTC-3 todo el año (sin horario de verano).
// Preventa: $10.000 hasta el domingo 13/12 inclusive. Desde el lunes 14/12 00:00: $12.000.
export const PRESALE_END = Date.parse("2026-12-14T00:00:00-03:00");
// "Sábado 2 de enero desde las 00:00" = la medianoche en que empieza el sábado 2/1.
export const EVENT_START = Date.parse("2027-01-02T00:00:00-03:00");

export const PRICE_PRESALE = "$10.000";
export const PRICE_GENERAL = "$12.000";
export const SAVINGS = "$2.000";

export const isPresale = (now = Date.now()) => now < PRESALE_END;

// Descripción para buscadores y vistas previas (WhatsApp, Facebook, X): cambia sola el lun 14/12.
export function getDescription(now = Date.now()) {
  const base = "Sábado 2/1 desde las 00:00. DJ Todone y DJ Valee2k, fogón, barra con bebidas y hielo.";
  return isPresale(now)
    ? `${base} Preventa ${PRICE_PRESALE} hasta el domingo 13. Cupos limitados.`
    : `${base} Entrada ${PRICE_GENERAL}. Cupos limitados.`;
}
