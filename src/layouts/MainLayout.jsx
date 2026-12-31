import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";

function MainLayout() {
  return (
    <>
      <main className="app-content">
        <Navbar />
        <Outlet />
      </main>
    </>
  );
}

export default MainLayout;