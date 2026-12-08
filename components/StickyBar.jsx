"use client";

import { WA_LIST_URL } from "@/lib/event";
import { ChatIcon } from "./icons";
import { Countdown, Price, usePresale } from "./Pricing";

// Barra fija al pie, siempre visible: precio, contador corriendo y botón para anotarse.
export default function StickyBar() {
  const presale = usePresale();

  return (
    <div className="sticky">
      <div className="wrap">
        <div className="sticky-info">
          <small>{presale ? "PREVENTA · TERMINA EN" : "ENTRADA · FALTAN PARA EL 26"}</small>
          <div className="sticky-row">
            <span className="p">
              <Price />
            </span>
            <Countdown compact />
          </div>
        </div>
        <a className="buy" href={WA_LIST_URL} target="_blank" rel="noopener noreferrer">
          <ChatIcon />
          ANOTARME
        </a>
      </div>
    </div>
  );
}
