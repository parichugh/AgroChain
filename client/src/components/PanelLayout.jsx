import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function PanelLayout({ panel }) {
  return (
    <div className="app-layout">
      <Sidebar panel={panel} />
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
