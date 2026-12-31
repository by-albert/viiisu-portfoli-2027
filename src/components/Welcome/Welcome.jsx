
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Welcome.scss";

gsap.registerPlugin(ScrollTrigger);

function Welcome() {
  const sectionRef = useRef(null);
  const wordRef = useRef(null);
  const hintRef = useRef(null);

  
useLayoutEffect(() => {
  const ctx = gsap.context(() => {
    // Seleccionamos los puntos de las tres i.
    const dots = wordRef.current.querySelectorAll(".welcome__dot");

    // Segunda i: punto central.
    const focusDot = dots[1];

    if (!focusDot) return;

    // Medimos el punto antes de iniciar cualquier transformación.
    const rect = focusDot.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    // Calculamos la escala necesaria para cubrir toda la pantalla.
    const targetScale =
      (Math.hypot(window.innerWidth, window.innerHeight) * 2) /
      Math.max(rect.width, rect.height);

    // Estado inicial del punto protagonista.
    gsap.set(focusDot, {
      scale: 1,
      opacity: 1,
      transformOrigin: "50% 50%",
      force3D: false,
    });

    // Estado inicial del indicador.
    gsap.set(hintRef.current, {
      opacity: 1,
    });

    // Animación controlada por el scroll.
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * 0.5}`,
        scrub: 0.7,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // 1. Zoom del punto de la segunda i.
    timeline.to(
      focusDot,
      {
        scale: targetScale,
        ease: "none",
        duration: 1,
        force3D: false,
      },
      0
    );

    // 2. Desaparición del indicador de scroll.
    timeline.to(
      hintRef.current,
      {
        opacity: 0,
        ease: "none",
        duration: 0.15,
      },
      0
    );

  }, sectionRef);

  return () => ctx.revert();
}, []);


  return (
    <section className="welcome" ref={sectionRef}>
      <div className="welcome__stage">

        {/* Nombre VIIISU */}
        <div
          className="welcome__word"
          ref={wordRef}
          aria-label="VIIISU"
        >
          <span>v</span>

          {/* Primera i */}
          <span className="welcome__i">
            <svg
              className="welcome__dot"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="50" fill="#fff" />
            </svg>

            <span className="welcome__stem">ı</span>
          </span>

          {/* Segunda i: punto protagonista */}
          <span className="welcome__i welcome__i--focus">
            <svg
              className="welcome__dot"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="50" fill="#fff" />
            </svg>

            <span className="welcome__stem">ı</span>
          </span>

          {/* Tercera i */}
          <span className="welcome__i">
            <svg
              className="welcome__dot"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="50" fill="#fff" />
            </svg>

            <span className="welcome__stem">ı</span>
          </span>

          <span>s</span>
          <span>u</span>
        </div>

        {/* Indicador de scroll */}
        <div
          className="welcome__hint"
          ref={hintRef}
        >
          <span>SCROLL TO EXPLORE</span>
          <span className="welcome__arrow">↓</span>
        </div>

      </div>
    </section>
  );
}

export default Welcome;
