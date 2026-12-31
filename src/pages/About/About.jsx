
import { useState } from "react";
import "./About.scss";

function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="about" id="about">
      <div className="about__content">
      <span className="about__subtitle">¿Quién es VIIISU?</span>

        <h1>Sobre mí</h1>

        <p>
          ¡Hey! Soy Albert, aunque quizá me conozcas como VIIISU. Apasionado por el deporte, la moda, la música y todo aquello que merece ser contado a través de una imagen.
          
          <br />
          <br />
          
          Creo que hay momentos que solo suceden una vez y que merecen quedarse con nosotros.   
          <br />
          Por eso, busco capturar algo más que una escena: conservar la esencia.
          <br />
          <br />
          
          Mi objetivo es que, cada vez que vuelvas a mirar una fotografía, puedas sentirte de nuevo allí, como si el tiempo no hubiera pasado.
        </p>

        {showMore && (
          <div className="about__extra">
            <p>
              <p>___________________</p>

              <br />
              <h3>Mi trayectoria:</h3>
              
              Nací en Barcelona, donde también comenzó mi camino. Durante cinco años me formé en el ámbito de la informática, aunque con el tiempo me di cuenta de que no terminaba de encontrar mi lugar.
              Fue gracias a unas prácticas que tuve la oportunidad de acercarme al mundo audiovisual. Aquella experiencia despertó en mí una curiosidad que, poco a poco, se convirtió en algo más: las ganas de crear, experimentar y contar historias a través de imágenes.
              <br />
              <br />
              
              A principios de 2025 empecé a fotografiar los partidos de fútbol sala de mi hermano. Cada partido era una oportunidad para aprender algo nuevo: entender mejor mi cámara, experimentar con sus configuraciones y, sobre todo, desarrollar esa mirada que te permite encontrar *la fotografía* entre tantos momentos.
              <br />
              <br />
              
              Con el tiempo, mi interés fue más allá del deporte. Empecé a fotografiar conciertos, eventos y diferentes situaciones, explorando nuevos estilos y formas de capturar lo que tenía delante.
              Lo que comenzó como una forma de experimentar terminó convirtiéndose en una pasión y en el camino profesional que hoy quiero seguir construyendo.
              
            </p>
          </div>
        )}

        <button
          className="about__read-more"
          onClick={() => setShowMore(!showMore)}
          aria-expanded={showMore}
        >
          {showMore ? "Leer menos −" : "Leer más +"}
        </button>

      </div>
    </section>
  );
}

export default About;
