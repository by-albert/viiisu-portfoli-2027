
import Navbar from "../../components/Navbar/Navbar";
import ProjectGrid from "../../components/ProjectGrid/ProjectGrid";

import "./Home.scss";

function Home() {
  return (
    <main className="home" id="home">
      <Navbar />

      <ProjectGrid />
    </main>
  );
}

export default Home;
