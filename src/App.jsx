
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import ProjectDetail from "./pages/ProjectDetail/ProjectDetail";
import AmbientBackground from "./components/AmbientBackground/AmbientBackground";

function App() {
  return (
    <>
      <AmbientBackground />

      <div className="app-content">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/project/:id"
              element={<ProjectDetail />}
            />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
