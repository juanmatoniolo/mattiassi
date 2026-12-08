"use client";

import { useEffect, useState } from "react";

// Barra inferior con precio + botón: aparece cuando el ticket del hero sale de pantalla.
export default function StickyBar({ targetId, children }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const io = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    io.observe(target);
    return () => io.disconnect();
  }, [targetId]);

  return (
    <div className={`sticky${visible ? " on" : ""}`} inert={!visible}>
      <div className="wrap">{children}</div>
    </div>
  );
}
