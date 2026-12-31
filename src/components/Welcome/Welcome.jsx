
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
      // Todas las letras del nombre.
      const letters = Array.from(wordRef.current.children);

      // Segunda i: i(i)i.
      const focusLetter = letters[2];
      const dots = wordRef.current.querySelectorAll(".welcome__dot");
      const focusDot = dots[1];

      const focusStem = focusLetter.querySelector(".welcome__stem");

      // Estado inicial: nombre y texto completamente visibles.
      gsap.set(letters, { opacity: 1 });
      gsap.set(focusDot, {
        opacity: 1,
        scale: 1,
        transformOrigin: "center center",
      });
      gsap.set(focusStem, { opacity: 1 });
      gsap.set(hintRef.current, { opacity: 1 });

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

      // 1. El punto de la segunda i aumenta de tamaño.
      timeline.to(
        focusDot,
        {
          scale: () => {
            const rect = focusDot.getBoundingClientRect();

            return (
              (Math.hypot(window.innerWidth, window.innerHeight) * 2) /
              Math.max(rect.width, rect.height)
            );
          },
          ease: "none",
          duration: 1,
        },
        0
      );

      // 2. Desaparecen las demás letras.
      timeline.to(
        letters.filter((letter) => letter !== focusLetter),
        {
          opacity: 0,
          ease: "none",
          duration: 0.3,
        },
        0.45
      );

      // 3. Desaparece el palo de la segunda i.
      timeline.to(
        focusStem,
        {
          opacity: 0,
          ease: "none",
          duration: 0.2,
        },
        0.45
      );

      // 4. Desaparece el indicador de scroll.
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

        <div
          className="welcome__word"
          ref={wordRef}
          aria-label="VIIISU"
        >
          <span>v</span>

          {/* Primera i */}
          <span className="welcome__i">
            <span className="welcome__dot" />
            <span className="welcome__stem">ı</span>
          </span>

          {/* Segunda i: punto protagonista */}
          <span className="welcome__i welcome__i--focus">
            <span className="welcome__dot" />
            <span className="welcome__stem">ı</span>
          </span>

          {/* Tercera i */}
          <span className="welcome__i">
            <span className="welcome__dot" />
            <span className="welcome__stem">ı</span>
          </span>

          <span>s</span>
          <span>u</span>
        </div>

        {/* Indicador de scroll */}
        <div className="welcome__hint" ref={hintRef}>
          <span>SCROLL TO EXPLORE</span>
          <span className="welcome__arrow">↓</span>
        </div>

      </div>
    </section>
  );
}

export default Welcome;
