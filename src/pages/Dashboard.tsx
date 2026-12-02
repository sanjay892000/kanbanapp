import { useNavigate } from "react-router-dom";
import {
  Plus,
  ArrowUpRight,
  CheckCircle2,
  CircleDashed,
  Clock3,
  MoreHorizontal,
} from "lucide-react";

import type { Board } from "../types";

export default function Dashboard({
  boards,
  onCreate,
}: {
  boards: Board[];
  onCreate: () => void;
}) {

  const navigate = useNavigate();
  const tasks = boards.flatMap((b) => b.tasks);
  const done = tasks.filter((t) => bDone(boards, t.id)).length;
  
  return (
    <div className="page">
      <div className="welcome-row">
        <div>
          <span className="eyebrow">MONDAY, YOUR WORKSPACE</span>
          <h1>
            Good things happen
            <br />
            <em>when work flows.</em>
          </h1>
          <p>Here’s what’s moving across your projects today.</p>
        </div>
        <button className="btn primary" onClick={onCreate}>
          <Plus size={17} /> New board
        </button>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple">
            <LayersIcon />
          </div>
          <span>Active boards</span>
          <strong>{boards.length}</strong>
          <small>Across your workspace</small>
        </div>
        <div className="stat-card">
          <div className="stat-icon blue">
            <CircleDashed size={19} />
          </div>
          <span>Open tasks</span>
          <strong>{tasks.length - done}</strong>
          <small>Ready to make progress</small>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">
            <CheckCircle2 size={19} />
          </div>
          <span>Completed tasks</span>
          <strong>{done}</strong>
          <small>Nice work, keep it up</small>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">
            <Clock3 size={19} />
          </div>
          <span>Due soon</span>
          <strong>
            {
              tasks.filter(
                (t) =>
                  t.dueDate &&
                  new Date(t.dueDate) >= new Date() &&
                  new Date(t.dueDate) <= new Date(Date.now() + 7 * 86400000),
              ).length
            }
          </strong>
          <small>In the next 7 days</small>
        </div>
      </div>
      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR WORKSPACE</span>
          <h2>Recent boards</h2>
        </div>
        <button className="text-btn" onClick={onCreate}>
          Create board <Plus size={15} />
        </button>
      </div>
      <div className="board-grid">
        {boards.map((b, i) => (
          <article
            className="board-tile"
            key={b.id}
            onClick={() => navigate(`/board/${b.id}`)}
          >
            <div className={`tile-art art-${i % 4}`}>
              <div className="mini-board">
                <i />
                <i />
                <i />
              </div>
              <button
                className="tile-more"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreHorizontal size={18} />
              </button>
            </div>
            <div className="tile-content">
              <div>
                <h3>{b.name}</h3>
                <p>{b.description || "No description added"}</p>
              </div>
              <ArrowUpRight size={18} />
            </div>
            <div className="tile-meta">
              <span>{b.tasks.length} tasks</span>
              <span>{b.columns.length} lists</span>
              <div className="avatar-stack">
                <img src="https://i.pravatar.cc/60?img=47" />
                <img src="https://i.pravatar.cc/60?img=12" />
              </div>
            </div>
          </article>
        ))}
        <button className="new-board-tile" onClick={onCreate}>
          <span>
            <Plus size={20} />
          </span>
          <b>Create a new board</b>
          <small>Start with a fresh canvas</small>
        </button>
      </div>
    </div>
  );
}
function bDone(boards: Board[], id: string) {
  return boards.some((b) =>
    b.tasks.some(
      (t) =>
        t.id === id &&
        b.columns.find((c) => c.id === t.columnId)?.title.toLowerCase() ===
          "done",
    ),
  );
}
function LayersIcon() {
  return <CircleDashed size={19} />;
}
