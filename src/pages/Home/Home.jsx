
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Welcome from "../../components/Welcome/Welcome";
import Galleries from "../../components/Galleries/Galleries";
import About from "../About/About";

import "./Home.scss";

function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash !== "#galleries") return;

    const timeout = setTimeout(() => {
      const galleries = document.getElementById("galleries");

      if (!galleries) return;

      const top =
        galleries.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }, 300);

    return () => clearTimeout(timeout);
  }, [location.hash]);

  return (
    <main className="home" id="home">
      <Welcome />
      <Galleries />
      <About />
    </main>
  );
}

export default Home;