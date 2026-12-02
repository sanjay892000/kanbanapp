export type Priority = "Low" | "Medium" | "High";

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assigneeId: number | null;
  priority: Priority;
  labels: Label[];
  dueDate: string;
  createdAt: string;
  columnId: string;
}

export interface Column {
  id: string;
  title: string;
  taskIds: string[];
}

export interface Board {
  id: string;
  name: string;
  description: string;
  columns: Column[];
  tasks: Task[];
  createdAt: string;
}
