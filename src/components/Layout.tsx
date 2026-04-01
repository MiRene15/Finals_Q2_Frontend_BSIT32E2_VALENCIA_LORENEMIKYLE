import { Outlet } from "react-router-dom";
import ChainStatusBanner from "./ChainStatusBanner";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div className="shell">
      <Navbar />
      <ChainStatusBanner />
      <main className="page-shell">
        <Outlet />
      </main>
    </div>
  );
}
