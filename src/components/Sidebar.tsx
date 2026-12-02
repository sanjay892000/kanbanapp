import { NavLink } from "react-router-dom";
import { LayoutDashboard, Settings, Layers, Plus } from "lucide-react";
import type { Board } from "../types";


export default function Sidebar({
  boards,
  onCreate,
}: {
  boards: Board[];
  onCreate: () => void;
}) {


  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">K</div>
        <span>Kanban</span>
      </div>
      <div className="workspace">
        <div className="workspace-logo">W</div>
        <div>
          <b>Workspace</b>
          <small>Personal space</small>
        </div>
        <span className="chevron">⌄</span>
      </div>
      <span className="nav-caption">MENU</span>
      <NavLink
        to="/"
        end
        className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
      >
        <LayoutDashboard size={18} /> Overview
      </NavLink>
      <div className="nav-section">
        <span className="nav-caption">YOUR BOARDS</span>
        <button
          className="tiny-add"
          onClick={onCreate}
          aria-label="Create board"
        >
          <Plus size={16} />
        </button>
      </div>
      {boards.map((b) => (
        <NavLink
          key={b.id}
          to={`/board/${b.id}`}
          className={({ isActive }) =>
            `nav-link board-link ${isActive ? "active" : ""}`
          }
        >
          <Layers size={16} />
          <span>{b.name}</span>
        </NavLink>
      ))}
      <NavLink
        to="/settings"
        className={({ isActive }) =>
          `nav-link settings-link ${isActive ? "active" : ""}`
        }
      >
        <Settings size={18} /> Settings
      </NavLink>
      <div className="sidebar-bottom">
        <div className="upgrade-icon">✦</div>
        <b>Make work flow</b>
        <p>Keep your projects moving with a little more clarity.</p>
        <button onClick={onCreate}>
          Create a board <span>↗</span>
        </button>
      </div>
    </aside>
  );
}
