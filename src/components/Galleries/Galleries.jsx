
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ProjectGrid from "../ProjectGrid/ProjectGrid";

import "./Galleries.scss";

gsap.registerPlugin(ScrollTrigger);

function Galleries() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const header = sectionRef.current.querySelector(
        ".galleries__header"
      );

      const content = sectionRef.current.querySelector(
        ".galleries__content"
      );

      // Estado inicial
      gsap.set([header, content], {
        opacity: 0,
        y: 60,
      });

      // Animación vinculada al scroll
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top 20%",
          scrub: 5,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(header, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "none",
        })
        .to(
          content,
          {
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: "none",
          },
          "-=0.3"
        );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="galleries"
      id="galleries"
      ref={sectionRef}
    >
      <div className="galleries__header">
        <span className="galleries__subtitle">
          PORTFOLIO / 2026
        </span>

        <h2 className="galleries__title">
          Selected Work
        </h2>
      </div>

      <div className="galleries__content">
        <ProjectGrid />
      </div>
    </section>
  );
}

export default Galleries;
