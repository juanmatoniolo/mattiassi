import Image from "next/image";
import StickyBar from "@/components/StickyBar";
import luna from "@/public/luna.jpg";
import patio from "@/public/patio.jpg";
import {
  LINEUP,
  MAPS_URL,
  PRICE_GENERAL,
  PRICE_PRESALE,
  WA_LIST_URL,
  WA_URL,
  WHATSAPP_DISPLAY,
  getPricing,
} from "@/lib/event";

// La página se regenera cada 5 min, así el precio cambia solo el lunes 14/12 sin redeploy.
export const revalidate = 300;

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Home() {
  const { presale, current, label } = getPricing();

  return (
    <>
      <section className="hero" id="inicio">
        <Image
          src={luna}
          alt="Amigos alrededor de un fogón en la playa, de noche, con la luna"
          priority
          fill
          sizes="100vw"
          placeholder="blur"
          className="hero-img"
        />
        <div className="top">
          <div className="wrap">
            <span>CAMPO DE MATTIASSI</span>
            <span>SÁB 26.12 · 00 HS</span>
          </div>
        </div>

        <div className="heroin">
          <div className="wrap">
            <div>
              <p className="kick">SÁBADO 26 DE DICIEMBRE · DESDE LAS 00:00</p>
              <h1>
                NOS VEMOS <span>EL 26</span>
              </h1>
              <p className="sub">
                Fogón, música, barra y conservadora en el Campo de Mattiassi. Sin hora límite.
              </p>
            </div>

            <div className="ticket" id="entrada">
              <div className="tk-badge">CUPOS LIMITADOS</div>
              <div className="tk-row">
                <div>
                  <div className="tk-name">{label}</div>
                  <div className="tk-date">
                    {presale ? "Hasta el domingo 13/12" : "Sáb 26.12 · 00:00 hs"}
                  </div>
                </div>
                <div className="price">{current}</div>
              </div>
              {presale && (
                <p className="tk-next">
                  Desde el lunes 14/12: <b>{PRICE_GENERAL}</b>
                </p>
              )}
              <div className="cut" aria-hidden="true" />
              <ul className="tk-list">
                <li>
                  <span>Lugar</span>
                  <b>
                    <a href={MAPS_URL} {...ext}>
                      Campo de Mattiassi ↗
                    </a>
                  </b>
                </li>
                <li>
                  <span>Barra</span>
                  <b>Bebidas y hielo</b>
                </li>
                <li>
                  <span>Conservadora</span>
                  <b>Se puede traer</b>
                </li>
                <li>
                  <span>Estacionamiento</span>
                  <b>Limitado</b>
                </li>
              </ul>
              <a className="buy" href={WA_LIST_URL} {...ext}>
                ANOTARME EN LA LISTA
              </a>
              <p className="note">Te abre WhatsApp con el mensaje listo · {WHATSAPP_DISPLAY}</p>
            </div>
          </div>
        </div>
      </section>

      {presale && (
        <section className="band promo" aria-labelledby="precios">
          <div className="wrap">
            <h2 id="precios">PREVENTA</h2>
            <div className="tiers">
              <div className="tier now">
                <div className="l">Hasta el domingo 13/12</div>
                <div className="p">{PRICE_PRESALE}</div>
                <div className="s">Precio actual</div>
              </div>
              <div className="tier">
                <div className="l">Desde el lunes 14/12</div>
                <div className="p">{PRICE_GENERAL}</div>
                <div className="s">Precio general</div>
              </div>
            </div>
            <p className="promo-note">Los cupos son limitados: anotate antes de que se agoten.</p>
          </div>
        </section>
      )}

      <section className="band" id="lista" aria-labelledby="lista-h">
        <div className="wrap">
          <h2 id="lista-h">LISTA POR WHATSAPP</h2>
          <ol className="steps">
            <li>Tocá “Anotarme en la lista”.</li>
            <li>Se abre WhatsApp con el mensaje listo: mandalo.</li>
            <li>Te anotamos en la lista y te pasamos los datos.</li>
          </ol>
        </div>
      </section>

      <section className="band" aria-labelledby="lineup-h">
        <div className="wrap">
          <h2 id="lineup-h">LINE UP</h2>
          <div className="lineup">
            {LINEUP.map((dj) => (
              <div className="dj" key={dj.name}>
                <div className={`n${dj.accent ? " red" : ""}`}>{dj.name}</div>
                <div className="t">{dj.time}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band flush-top" aria-labelledby="info-h">
        <div className="wrap two">
          <div>
            <h2 id="info-h">LA INFO</h2>
            <div className="facts">
              <Fact label="Fecha" value="Sábado 26 de diciembre" />
              <Fact label="Arranca" value="00:00 hs" />
              <Fact label="Dónde" value="Campo de Mattiassi">
                <a className="vlink" href={MAPS_URL} {...ext}>
                  Ver en el mapa →
                </a>
              </Fact>
              <Fact label="Entrada" value={current}>
                <span className="fsub">
                  {presale ? `Preventa hasta dom 13/12 · luego ${PRICE_GENERAL}` : "Precio general"}
                </span>
              </Fact>
              <Fact label="Cupos" value="Limitados" red />
              <Fact label="Conservadora" value="Se puede traer" />
              <Fact label="Barra" value="Bebidas y venta de hielo" />
              <Fact label="Estacionamiento" value="Limitado" red />
            </div>

            <a className="map" href={MAPS_URL} {...ext}>
              <div>
                <b>Ubicación del campo</b>
                <span>Abrí Google Maps para ver cómo llegar</span>
              </div>
              <i>CÓMO LLEGAR →</i>
            </a>

            <section className="faq" aria-labelledby="faq-h">
              <h3 id="faq-h" className="faq-title">
                PREGUNTAS FRECUENTES
              </h3>
              <Faq q="¿Cuánto sale la entrada?">
                {PRICE_PRESALE} en preventa hasta el domingo 13/12. Desde el lunes 14/12 pasa a{" "}
                {PRICE_GENERAL}. Los cupos son limitados.
              </Faq>
              <Faq q="¿Cómo consigo la entrada?">
                Es con lista: escribinos por WhatsApp al {WHATSAPP_DISPLAY} y te anotamos.
              </Faq>
              <Faq q="¿Puedo llevar conservadora?">
                Sí, podés llegar con tu conservadora. Además hay barra con bebidas y venta de hielo.
              </Faq>
              <Faq q="¿Hay estacionamiento?">
                Sí, pero es limitado. Si podés, compartí el auto o vení en grupo.
              </Faq>
              <Faq q="¿Cómo llego?">
                Tocá{" "}
                <a href={MAPS_URL} {...ext}>
                  Cómo llegar
                </a>{" "}
                y se abre la ubicación del campo en Google Maps.
              </Faq>
              <Faq q="¿Hasta qué hora es?">
                Arranca a las 00:00 y no tiene hora límite: DJ Valee2k toca hasta que salga el sol.
              </Faq>
              <Faq q="¿Tengo otra duda?">
                Escribinos por WhatsApp al{" "}
                <a href={WA_URL} {...ext}>
                  {WHATSAPP_DISPLAY}
                </a>
                .
              </Faq>
            </section>
          </div>

          <div className="photo">
            <Image
              src={patio}
              alt="Grupo de amigos alrededor del fogón en un patio de noche"
              fill
              sizes="(max-width: 860px) 90vw, 45vw"
              placeholder="blur"
            />
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>
            <a href={MAPS_URL} {...ext}>
              Campo de Mattiassi (ver mapa)
            </a>{" "}
            · Sábado 26.12 · 00:00 hs
          </span>
          <span>WhatsApp {WHATSAPP_DISPLAY}</span>
        </div>
      </footer>

      <StickyBar targetId="entrada">
        <div className="p">
          {current}
          <small>{presale ? "PREVENTA · HASTA DOM 13/12" : "ENTRADA GENERAL · SÁB 26.12"}</small>
        </div>
        <a className="buy" href={WA_LIST_URL} {...ext}>
          ANOTARME
        </a>
      </StickyBar>
    </>
  );
}

function Fact({ label, value, red, children }) {
  return (
    <div className="fact">
      <div className="l">{label}</div>
      <div className={`v${red ? " red" : ""}`}>{value}</div>
      {children}
    </div>
  );
}

function Faq({ q, children }) {
  return (
    <details className="q">
      <summary>{q}</summary>
      <p>{children}</p>
    </details>
  );
}
