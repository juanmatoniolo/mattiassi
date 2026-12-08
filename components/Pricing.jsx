"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import { EVENT_START, PRESALE_END, PRICE_GENERAL, PRICE_PRESALE } from "@/lib/event";

// Reloj compartido: avanza de a 1 segundo. En el servidor (y durante la hidratación)
// devuelve null, así el HTML estático coincide y el contador se completa al cargar.
function subscribe(cb) {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
}
const getNow = () => Math.floor(Date.now() / 1000) * 1000;
const getServerNow = () => null;
const useNow = () => useSyncExternalStore(subscribe, getNow, getServerNow);

const PresaleContext = createContext(true);

// `initial` viene del servidor (ISR). En el navegador se recalcula cada segundo,
// así a las 00:00 del lunes 14/12 el precio cambia en vivo, sin recargar.
export function PricingProvider({ initial, children }) {
  const now = useNow();
  const presale = now === null ? initial : now < PRESALE_END;
  return <PresaleContext.Provider value={presale}>{children}</PresaleContext.Provider>;
}

export const usePresale = () => useContext(PresaleContext);

export function Price() {
  return usePresale() ? PRICE_PRESALE : PRICE_GENERAL;
}

export function PresaleOnly({ children }) {
  return usePresale() ? children : null;
}

export function GeneralOnly({ children }) {
  return usePresale() ? null : children;
}

const pad = (n) => String(n).padStart(2, "0");

function split(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    [Math.floor(s / 86400), "días"],
    [Math.floor((s % 86400) / 3600), "hs"],
    [Math.floor((s % 3600) / 60), "min"],
    [s % 60, "seg"],
  ];
}

// Cuenta regresiva: primero hasta el fin de la preventa, después hasta el evento.
export function Countdown({ compact = false }) {
  const now = useNow();
  const presale = usePresale();

  if (now !== null && now >= EVENT_START) {
    return <p className="cd-done">Ya arrancó. Te esperamos en el campo.</p>;
  }

  const target = presale ? PRESALE_END : EVENT_START;
  const parts = now === null ? null : split(target - now);
  const label = presale ? `Preventa ${PRICE_PRESALE} · termina en` : "Faltan para el 26";

  if (compact) {
    const [[d], [h], [m], [s]] = parts ?? split(0);
    return (
      <span className="cd-inline" role="timer" aria-label={label}>
        {parts ? `${d}d ${pad(h)}:${pad(m)}:${pad(s)}` : "--d --:--:--"}
      </span>
    );
  }

  return (
    <div className="cd" role="timer" aria-label={label}>
      <p className="cd-label">{label}</p>
      <div className="cd-grid">
        {(parts ?? split(0)).map(([v, u]) => (
          <div className="cd-cell" key={u}>
            <span className="cd-num">{parts ? pad(v) : "--"}</span>
            <span className="cd-unit">{u}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
