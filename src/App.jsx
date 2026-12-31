import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import ProjectDetail from "./pages/ProjectDetail/ProjectDetail";

import AmbientBackground from "./components/AmbientBackground/AmbientBackground";

function App() {
  return (
    <>
      <AmbientBackground />

      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;