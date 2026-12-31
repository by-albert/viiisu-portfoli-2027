import "./Home.scss";

import Welcome from "../../components/Welcome/Welcome";

import ProjectGrid from "../../components/ProjectGrid/ProjectGrid";

import Footer from "../../components/Footer/Footer";


function Home() {
  return (
    <>
      <main className="home" id="home">
        <Welcome />
        {/* <ProjectGrid /> */}
        <Footer />
      </main>
    </>
  );
}

export default Home;
