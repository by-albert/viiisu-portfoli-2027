import Welcome from "../../components/Welcome/Welcome";
import Galleries from "../../components/Galleries/Galleries";
import Footer from "../../components/Footer/Footer";

import "./Home.scss";

function Home() {
  return (
    <>
      <main className="home">
        <Welcome />
        <Galleries />
      </main>

      <Footer />
    </>
  );
}

export default Home;