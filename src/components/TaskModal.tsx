import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Task, User, Priority } from "../types";

type Props = {
  open: boolean;
  task?: Task | null;
  users: User[];
  columnId: string;
  onClose: () => void;
  onSave: (task: Task) => void;
};

export default function TaskModal({
  open,
  task,
  users,
  columnId,
  onClose,
  onSave,
}: Props) {
  const [title, setTitle] = useState(""),
    [description, setDescription] = useState(""),
    [assignee, setAssignee] = useState(""),
    [priority, setPriority] = useState<Priority>("Medium"),
    [dueDate, setDueDate] = useState(""),
    [labels, setLabels] = useState("");

  useEffect(() => {
    if (open) {
      setTitle(task?.title ?? "");
      setDescription(task?.description ?? "");
      setAssignee(task?.assigneeId ? String(task.assigneeId) : "");
      setPriority(task?.priority ?? "Medium");
      setDueDate(task?.dueDate ?? "");
      setLabels(task?.labels.map((l) => l.name).join(", ") ?? "");
    }
  }, [open, task]);

  if (!open) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const tags = labels
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean)
      .map((name) => ({
        id: name.toLowerCase().replace(/\s+/g, "-"),
        name,
        color: "#e8eaff",
      }));
    onSave({
      id: task?.id ?? crypto.randomUUID(),
      title: title.trim(),
      description,
      assigneeId: assignee ? Number(assignee) : null,
      priority,
      labels: tags,
      dueDate,
      createdAt: task?.createdAt ?? new Date().toISOString(),
      columnId,
    });
    onClose();
  }
  
  return (
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form className="modal" onSubmit={submit}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">TASK DETAILS</span>
            <h2>{task ? "Edit task" : "Create a task"}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={19} />
          </button>
        </div>
        <label>
          Task title
          <input
            autoFocus
            required
            maxLength={100}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Prepare launch assets"
          />
        </label>
        <label>
          Description
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a few details..."
          />
        </label>
        <div className="form-grid">
          <label>
            Assignee
            <select
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
            >
              <option value="">Unassigned</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.firstName} {u.lastName}
                </option>
              ))}
            </select>
          </label>
          <label>
            Priority
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>
        </div>
        <div className="form-grid">
          <label>
            Due date
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </label>
          <label>
            Labels
            <input
              value={labels}
              onChange={(e) => setLabels(e.target.value)}
              placeholder="Design, Research"
            />
            <small>Separate labels with commas</small>
          </label>
        </div>
        <div className="modal-actions">
          <button type="button" className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn primary">
            {task ? "Save changes" : "Create task"}
          </button>
        </div>
      </form>
    </div>
  );
}
