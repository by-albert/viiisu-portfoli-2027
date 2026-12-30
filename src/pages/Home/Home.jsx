
import Navbar from "../../components/Navbar/Navbar";
import "./Home.scss";

function Home() {
  return (
    <main className="home" id="home">
      <Navbar />

      <section className="home__hero">
        <div className="home__content">
          <span className="home__eyebrow">
            INDEPENDENT PHOTOGRAPHER · BARCELONA
          </span>

          <h1>
            Moments<br />
            in <span>focus.</span>
          </h1>

          <div className="home__bottom">
            <p>
              Capturing movement,<br />
              people and visual stories.
            </p>

            <a href="#work" className="home__discover">
              DISCOVER WORK <span>↓</span>
            </a>
          </div>
        </div>

        <span className="home__index">PORTFOLIO — 2027</span>
      </section>

      <section className="home__work" id="work">
        <span>01 — SELECTED WORK</span>
        <h2>Photography<br />without limits.</h2>
      </section>

      <section className="home__about" id="about">
        <span>02 — ABOUT</span>
        <h2>Behind the lens.</h2>
      </section>

      <section className="home__contact" id="contact">
        <span>03 — CONTACT</span>
        <h2>Let's create<br />something.</h2>
      </section>
    </main>
  );
}

export default Home;
