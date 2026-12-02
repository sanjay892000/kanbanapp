import { useMemo, useState } from "react";
import {
  Plus,
  MoreHorizontal,
  CalendarDays,
  Trash2,
  Pencil,
  X,
  Filter,
  SlidersHorizontal,
} from "lucide-react";
import type { Board, Task, User, Priority } from "../types";
import TaskModal from "../components/TaskModal";

type Props = {
  board: Board;
  users: User[];
  search: string;
  onUpdate: (b: Board) => void;
  onDeleteBoard: () => void;
};

export default function BoardPage({
  board,
  users,
  search,
  onUpdate,
  onDeleteBoard,
}: Props) {
  const [modal, setModal] = useState(false),
    [editing, setEditing] = useState<Task | null>(null),
    [target, setTarget] = useState(""),
    [priority, setPriority] = useState("All"),
    [assignee, setAssignee] = useState("All"),
    [label, setLabel] = useState("All"),
    [due, setDue] = useState("All"),
    [showFilters, setShowFilters] = useState(false),
    [menu, setMenu] = useState<string | null>(null),
    [renaming, setRenaming] = useState<string | null>(null),
    [newColumn, setNewColumn] = useState(false),
    [columnName, setColumnName] = useState("");
  const filtered = useMemo(
    () =>
      board.tasks.filter(
        (t) =>
          (!search || t.title.toLowerCase().includes(search.toLowerCase())) &&
          (priority === "All" || t.priority === priority) &&
          (assignee === "All" || String(t.assigneeId) === assignee) &&
          (label === "All" || t.labels.some((l) => l.name === label)) &&
          (due === "All" || (due === "dated" ? !!t.dueDate : !t.dueDate)),
      ),
    [board.tasks, search, priority, assignee, label, due],
  );
  const allLabels = Array.from(
    new Set(board.tasks.flatMap((t) => t.labels.map((l) => l.name))),
  );
  function saveTask(task: Task) {
    const tasks = editing
      ? board.tasks.map((t) => (t.id === task.id ? task : t))
      : [...board.tasks, task];
    const columns = board.columns.map((c) => ({
      ...c,
      taskIds: tasks.filter((t) => t.columnId === c.id).map((t) => t.id),
    }));
    onUpdate({ ...board, tasks, columns });
    setEditing(null);
  }
  function removeTask(id: string) {
    if (!confirm("Delete this task?")) return;
    const tasks = board.tasks.filter((t) => t.id !== id);
    onUpdate({
      ...board,
      tasks,
      columns: board.columns.map((c) => ({
        ...c,
        taskIds: c.taskIds.filter((x) => x !== id),
      })),
    });
  }
  function move(id: string, columnId: string) {
    const tasks = board.tasks.map((t) =>
      t.id === id ? { ...t, columnId } : t,
    );
    onUpdate({
      ...board,
      tasks,
      columns: board.columns.map((c) => ({
        ...c,
        taskIds: tasks.filter((t) => t.columnId === c.id).map((t) => t.id),
      })),
    });
  }
  function renameColumn(id: string, title: string) {
    if (title.trim())
      onUpdate({
        ...board,
        columns: board.columns.map((c) =>
          c.id === id ? { ...c, title: title.trim() } : c,
        ),
      });
    setRenaming(null);
  }
  function deleteColumn(id: string) {
    const col = board.columns.find((c) => c.id === id);
    if (!col) return;
    if (!confirm(`Delete “${col.title}” and its ${col.taskIds.length} tasks?`))
      return;
    onUpdate({
      ...board,
      columns: board.columns.filter((c) => c.id !== id),
      tasks: board.tasks.filter((t) => t.columnId !== id),
    });
  }
  return (
    <div className="page board-page">
      <div className="board-header">
        <div>
          <span className="eyebrow">PROJECT BOARD</span>
          <h1>
            {board.name}{" "}
            <button
              className="edit-board-title"
              title="Edit board details"
              onClick={() => {
                const name = prompt("Board name", board.name);
                if (name === null || !name.trim()) return;
                const description = prompt(
                  "Board description",
                  board.description,
                );
                if (description !== null)
                  onUpdate({ ...board, name: name.trim(), description });
              }}
            >
              <Pencil size={14} />
            </button>
          </h1>
          <p>
            {board.description || "A shared space to keep every task moving."}
          </p>
        </div>
        <div className="board-actions">
          <button
            className="btn ghost"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={16} /> Filters
          </button>
          <button
            className="btn primary"
            onClick={() => {
              setTarget(board.columns[0]?.id ?? "");
              setEditing(null);
              setModal(true);
            }}
          >
            <Plus size={17} /> Add task
          </button>
          <button
            className="icon-btn"
            onClick={onDeleteBoard}
            title="Delete board"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
      {showFilters && (
        <div className="filter-bar">
          <SlidersHorizontal size={17} />
          <select
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
          >
            <option value="All">All assignees</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.firstName} {u.lastName}
              </option>
            ))}
          </select>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>All</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <select value={label} onChange={(e) => setLabel(e.target.value)}>
            <option value="All">All labels</option>
            {allLabels.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
          <select value={due} onChange={(e) => setDue(e.target.value)}>
            <option value="All">Any due date</option>
            <option value="dated">Has due date</option>
            <option value="none">No due date</option>
          </select>
          <button
            className="text-btn"
            onClick={() => {
              setAssignee("All");
              setPriority("All");
              setLabel("All");
              setDue("All");
            }}
          >
            Clear all
          </button>
        </div>
      )}
      <div className="board-summary">
        <span>
          <span className="live-dot" /> {filtered.length} tasks shown
        </span>
        <span>Updated just now</span>
      </div>
      <div className="kanban-scroll">
        <div className="kanban">
          {board.columns.map((col, index) => {
            const tasks = filtered.filter((t) => t.columnId === col.id);
            return (
              <section
                className="kanban-column"
                key={col.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const id = e.dataTransfer.getData("taskId");
                  if (id) move(id, col.id);
                }}
              >
                <div className="column-heading">
                  <div className={`column-dot dot-${index % 4}`} />
                  {renaming === col.id ? (
                    <input
                      className="rename-input"
                      autoFocus
                      defaultValue={col.title}
                      onBlur={(e) => renameColumn(col.id, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter")
                          renameColumn(col.id, e.currentTarget.value);
                        if (e.key === "Escape") setRenaming(null);
                      }}
                    />
                  ) : (
                    <h3>{col.title}</h3>
                  )}
                  <span className="count-pill">{tasks.length}</span>
                  <div className="column-menu-wrap">
                    <button
                      className="icon-btn tiny"
                      onClick={() => setMenu(menu === col.id ? null : col.id)}
                    >
                      <MoreHorizontal size={17} />
                    </button>
                    {menu === col.id && (
                      <div className="dropdown">
                        <button
                          onClick={() => {
                            setRenaming(col.id);
                            setMenu(null);
                          }}
                        >
                          <Pencil size={14} /> Rename
                        </button>
                        <button
                          className="danger-text"
                          onClick={() => {
                            deleteColumn(col.id);
                            setMenu(null);
                          }}
                        >
                          <Trash2 size={14} /> Delete column
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <div className="task-list">
                  {tasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      users={users}
                      onEdit={() => {
                        setEditing(task);
                        setTarget(col.id);
                        setModal(true);
                      }}
                      onDelete={() => removeTask(task.id)}
                      onDragStart={(e) =>
                        e.dataTransfer.setData("taskId", task.id)
                      }
                    />
                  ))}
                  {tasks.length === 0 && (
                    <div className="empty-column">Drop a task here</div>
                  )}
                </div>
                <button
                  className="add-task-link"
                  onClick={() => {
                    setEditing(null);
                    setTarget(col.id);
                    setModal(true);
                  }}
                >
                  <Plus size={16} /> Add a task
                </button>
              </section>
            );
          })}
          <button className="add-column" onClick={() => setNewColumn(true)}>
            <Plus size={17} /> Add another list
          </button>
        </div>
      </div>
      {newColumn && (
        <div className="overlay">
          <form
            className="modal small-modal"
            onSubmit={(e) => {
              e.preventDefault();
              if (columnName.trim()) {
                onUpdate({
                  ...board,
                  columns: [
                    ...board.columns,
                    {
                      id: crypto.randomUUID(),
                      title: columnName.trim(),
                      taskIds: [],
                    },
                  ],
                });
                setColumnName("");
                setNewColumn(false);
              }
            }}
          >
            <div className="modal-head">
              <h2>New list</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setNewColumn(false)}
              >
                <X size={18} />
              </button>
            </div>
            <label>
              List name
              <input
                autoFocus
                required
                value={columnName}
                onChange={(e) => setColumnName(e.target.value)}
                placeholder="e.g. Waiting"
              />
            </label>
            <div className="modal-actions">
              <button
                type="button"
                className="btn ghost"
                onClick={() => setNewColumn(false)}
              >
                Cancel
              </button>
              <button className="btn primary">Add list</button>
            </div>
          </form>
        </div>
      )}
      <TaskModal
        open={modal}
        task={editing}
        users={users}
        columnId={target}
        onClose={() => setModal(false)}
        onSave={saveTask}
      />
    </div>
  );
}


function TaskCard({
  task,
  users,
  onEdit,
  onDelete,
  onDragStart,
}: {
  task: Task;
  users: User[];
  onEdit: () => void;
  onDelete: () => void;
  onDragStart: (e: React.DragEvent) => void;
}) {
  const user = users.find((u) => u.id === task.assigneeId);
  return (
    <article className="task-card" draggable onDragStart={onDragStart}>
      <div className="task-card-top">
        <span className={`priority priority-${task.priority.toLowerCase()}`}>
          <i />
          {task.priority}
        </span>
        <button
          className="icon-btn tiny"
          onClick={onEdit}
          aria-label="Edit task"
        >
          <Pencil size={14} />
        </button>
      </div>
      <h4 onClick={onEdit}>{task.title}</h4>
      {task.description && <p>{task.description}</p>}
      {task.labels.length > 0 && (
        <div className="labels">
          {task.labels.map((l) => (
            <span key={l.id}>{l.name}</span>
          ))}
        </div>
      )}
      <div className="task-footer">
        {task.dueDate ? (
          <span className="due-date">
            <CalendarDays size={13} />
            {new Date(`${task.dueDate}T00:00:00`).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        ) : (
          <span />
        )}
        {user ? (
          <img
            className="assignee-avatar"
            title={`${user.firstName} ${user.lastName}`}
            src={user.image}
          />
        ) : (
          <span className="unassigned">—</span>
        )}
        <button className="delete-task" onClick={onDelete} title="Delete task">
          <Trash2 size={13} />
        </button>
      </div>
    </article>
  );
}
