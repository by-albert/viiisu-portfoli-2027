
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

import "./Welcome.scss";
import AmbientBackground from "../AmbientBackground/AmbientBackground";

function Welcome() {
  const sectionRef = useRef(null);
  const wordRef = useRef(null);
  const hintRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Seleccionamos los tres puntos de las i.
      const dots = wordRef.current.querySelectorAll(".welcome__dot");

      // Estado inicial: los puntos empiezan por encima de su posición.
      gsap.set(dots, {
        yPercent: -350,
        opacity: 0,
        scale: 0.85,
        transformOrigin: "50% 50%",
      });

      // El indicador de scroll aparece después de los puntos.
      gsap.set(hintRef.current, {
        opacity: 0,
        y: 15,
      });

      const timeline = gsap.timeline();

      // Los puntos caen uno detrás de otro.
      timeline.to(dots, {
        yPercent: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "bounce.out",
        stagger: 0.25,
      });

      // Aparece el indicador de scroll.
      timeline.to(
        hintRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.2"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="welcome" ref={sectionRef}>
        <AmbientBackground />

      <div className="welcome__stage">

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

          {/* Segunda i */}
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

        <div className="welcome__hint" ref={hintRef}>
          <span>SCROLL TO EXPLORE</span>
          <span className="welcome__arrow">↓</span>
        </div>

      </div>
    </section>
  );
}

export default Welcome;
