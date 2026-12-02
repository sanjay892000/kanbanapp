import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Search, Bell, Plus } from "lucide-react";
import Sidebar from "./Sidebar";
import type { Board } from "../types";

export default function Layout({
  boards,
  onCreate,
  search,
  setSearch,
}: {
  boards: Board[];
  onCreate: () => void;
  search: string;
  setSearch: (v: string) => void;
}) {
  const location = useLocation(),
    navigate = useNavigate();

  return (
    <div className="app-shell">
      <Sidebar boards={boards} onCreate={onCreate} />
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span>{" "}
            <b>
              {location.pathname === "/settings"
                ? "Settings"
                : location.pathname.startsWith("/board")
                  ? "Board"
                  : "Overview"}
            </b>
          </div>
          <div className="top-actions">
            <div className="searchbox">
              <Search size={17} />
              <input
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <kbd>⌘ K</kbd>
            </div>
            <button
              className="icon-btn notification"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <i />
            </button>
            <div className="profile">
              <img src="https://i.pravatar.cc/100?img=11" />
              <div>
                <b>Sanjay Singh</b>
                <small>Workspace admin</small>
              </div>
            </div>
          </div>
        </header>
        <div className="mobile-create">
          <button className="btn primary" onClick={() => navigate("/")}>
            <Plus size={16} /> Overview
          </button>
        </div>
        <Outlet />
      </main>
    </div>
  );
}
