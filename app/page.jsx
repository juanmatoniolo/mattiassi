import Image from "next/image";
import StickyBar from "@/components/StickyBar";
import { ArrowIcon, CarIcon, ChatIcon, CoolerIcon, PinIcon } from "@/components/icons";
import { Countdown, GeneralOnly, Price, PresaleOnly, PricingProvider } from "@/components/Pricing";
import luna from "@/public/luna.jpg";
import patio from "@/public/patio.jpg";
import {
  LINEUP,
  MAPS_URL,
  PRICE_GENERAL,
  PRICE_PRESALE,
  SAVINGS,
  WA_LIST_URL,
  WA_URL,
  WHATSAPP_DISPLAY,
  isPresale,
} from "@/lib/event";

// Se regenera cada 5 min; además el precio y la preventa se actualizan en vivo en el navegador.
export const revalidate = 300;

const ext = { target: "_blank", rel: "noopener noreferrer" };

function CtaButton({ children = "ANOTARME POR WHATSAPP" }) {
  return (
    <a className="buy" href={WA_LIST_URL} {...ext}>
      <ChatIcon />
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <PricingProvider initial={isPresale()}>
      {/* 1. HERO: qué, cuándo, dónde + acción principal a la vista */}
      <section className="hero" id="inicio">
        <Image
          src={luna}
          alt="Amigos alrededor de un fogón de noche, con la luna"
          priority
          fill
          sizes="100vw"
          placeholder="blur"
          className="hero-img"
        />
        <div className="top">
          <div className="wrap">
            <a href={MAPS_URL} {...ext} className="top-place" aria-label="Campo de Mattiassi: cómo llegar en Google Maps">
              CAMPO DE MATTIASSI
            </a>
            <a href={MAPS_URL} {...ext} className="top-map">
              <PinIcon /> CÓMO LLEGAR
            </a>
          </div>
        </div>

        <div className="heroin">
          <div className="wrap">
            <p className="kick">SÁBADO 26/12 · DESDE LAS 00:00</p>
            <h1>
              NOS VEMOS <span>EL 26</span>
            </h1>
            <p className="sub">
              DJ Todone y DJ Valee2k, fogón y barra en el Campo de Mattiassi. Hasta que salga el sol.
            </p>

            <div className="hero-cta" id="cta-hero">
              <Countdown />
              <CtaButton />
              <p className="micro">
                <PresaleOnly>
                  Preventa <b>{PRICE_PRESALE}</b> · después {PRICE_GENERAL} · <b className="red">cupos limitados</b>
                </PresaleOnly>
                <GeneralOnly>
                  Entrada <b>{PRICE_GENERAL}</b> · <b className="red">cupos limitados</b>
                </GeneralOnly>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LINE UP: los dos DJs como protagonistas */}
      <section className="band lineup-band" aria-labelledby="lineup-h">
        <div className="wrap">
          <p className="eyebrow">LA NOCHE</p>
          <h2 id="lineup-h">LINE UP</h2>
          <div className="djs">
            {LINEUP.map((dj, i) => (
              <article className={`dj-card${dj.accent ? " accent" : ""}`} key={dj.name}>
                <span className="dj-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <p className="dj-time">
                  {dj.from} <ArrowIcon /> {dj.to}
                </p>
                <h3 className="dj-name">{dj.name}</h3>
                <p className="dj-role">{dj.role}</p>
              </article>
            ))}
          </div>
          <div className="timeline" aria-hidden="true">
            <span>00:00</span>
            <span>03:00</span>
            <span>AMANECER</span>
          </div>
        </div>
      </section>

      {/* 3. BEBIDA + ESTACIONAMIENTO + CÓMO LLEGAR: lo práctico, antes de pedir la entrada */}
      <section className="band flush-top" aria-labelledby="bebida-h">
        <div className="wrap">
          <p className="eyebrow">ANTES DE IR</p>
          <h2 id="bebida-h">TRAÉ TU BEBIDA</h2>
          <div className="know">
            <div className="know-card good">
              <span className="know-ico">
                <CoolerIcon />
              </span>
              <h3>Podés llegar con tu conservadora</h3>
              <p>Y si te falta algo, hay barra con bebidas y venta de hielo.</p>
            </div>
            <div className="know-card warn">
              <span className="know-ico">
                <CarIcon />
              </span>
              <h3>Estacionamiento limitado</h3>
              <p>Compartí el auto o vení en grupo para no quedarte sin lugar.</p>
            </div>
          </div>

          <a className="route" href={MAPS_URL} {...ext}>
            <span className="route-pin" aria-hidden="true">
              <PinIcon />
            </span>
            <span className="route-text">
              <b>CÓMO LLEGAR</b>
              <span>Te muestra el recorrido en Google Maps desde donde estás</span>
            </span>
            <span className="route-go" aria-hidden="true">
              <ArrowIcon />
            </span>
          </a>
        </div>
      </section>

      {/* 4. ENTRADA: el gran cierre. Pregunta, urgencia, precio y cómo anotarse */}
      <section className="band entry" id="entrada" aria-labelledby="entrada-h">
        <div className="wrap">
          <div className="entry-head">
            <p className="eyebrow red">ENTRADA · CUPOS LIMITADOS</p>
            <h2 id="entrada-h">
              ¿NOS VEMOS <span>EL 26?</span>
            </h2>
            <p className="final-sub">
              <PresaleOnly>Anotate antes del domingo y pagás {PRICE_PRESALE}. </PresaleOnly>
              Los cupos son limitados.
            </p>
            <Countdown />
          </div>

          <PresaleOnly>
            <div className="tiers">
              <div className="tier now">
                <span className="tier-tag">AHORA</span>
                <div className="l">Preventa hasta el domingo 13/12</div>
                <div className="p">{PRICE_PRESALE}</div>
                <div className="s">Ahorrás {SAVINGS} anotándote ahora</div>
              </div>
              <div className="tier later">
                <div className="l">Desde el lunes 14/12</div>
                <div className="p">{PRICE_GENERAL}</div>
                <div className="s">Precio general</div>
              </div>
            </div>
          </PresaleOnly>
          <GeneralOnly>
            <div className="tiers single">
              <div className="tier now">
                <div className="l">Entrada general</div>
                <div className="p">{PRICE_GENERAL}</div>
                <div className="s">Cupos limitados</div>
              </div>
            </div>
          </GeneralOnly>

          <ol className="steps">
            <li>Tocá “Anotarme por WhatsApp”.</li>
            <li>Se abre el chat con el mensaje listo: mandalo.</li>
            <li>Te anotamos en la lista y te pasamos los datos.</li>
          </ol>

          <div className="entry-cta" id="cta-final">
            <CtaButton>
              ANOTARME · <Price />
            </CtaButton>
          </div>
        </div>
      </section>

      {/* 5. PREGUNTAS: objeciones restantes */}
      <section className="band flush-top" aria-labelledby="faq-h">
        <div className="wrap two">
          <div>
            <h2 id="faq-h">DUDAS</h2>
            <div className="faq">
              <Faq q="¿Cuánto sale la entrada?">
                <PresaleOnly>
                  {PRICE_PRESALE} en preventa hasta el domingo 13/12. Desde el lunes 14/12 pasa a {PRICE_GENERAL}.
                </PresaleOnly>
                <GeneralOnly>{PRICE_GENERAL}. La preventa ya terminó.</GeneralOnly> Los cupos son limitados.
              </Faq>
              <Faq q="¿Cómo consigo la entrada?">
                Es con lista: escribinos por WhatsApp al {WHATSAPP_DISPLAY} y te anotamos.
              </Faq>
              <Faq q="¿Puedo llevar mi bebida?">
                Sí, podés llegar con tu conservadora. También hay barra con bebidas y venta de hielo.
              </Faq>
              <Faq q="¿Hay estacionamiento?">
                Sí, pero es limitado. Si podés, compartí el auto o vení en grupo.
              </Faq>
              <Faq q="¿Cómo llego?">
                Tocá{" "}
                <a href={MAPS_URL} {...ext}>
                  Cómo llegar
                </a>{" "}
                y Google Maps te muestra el recorrido hasta el campo desde donde estés.
              </Faq>
              <Faq q="¿A qué hora empieza y termina?">
                Arranca el sábado 26/12 a las 00:00. DJ Todone toca hasta las 03:00 y DJ Valee2k sigue hasta
                que salga el sol.
              </Faq>
              <Faq q="¿Tengo otra duda?">
                Escribinos por WhatsApp al{" "}
                <a href={WA_URL} {...ext}>
                  {WHATSAPP_DISPLAY}
                </a>
                .
              </Faq>
            </div>
          </div>

          <div className="photo">
            <Image
              src={patio}
              alt="Grupo de amigos alrededor del fogón en un patio de noche"
              fill
              sizes="(max-width: 860px) 92vw, 45vw"
              placeholder="blur"
            />
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>
            <a href={MAPS_URL} {...ext}>
              Campo de Mattiassi (cómo llegar)
            </a>{" "}
            · Sábado 26/12 · 00:00 hs
          </span>
          <a href={WA_URL} {...ext}>
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </div>
      </footer>

      <StickyBar />
    </PricingProvider>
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
