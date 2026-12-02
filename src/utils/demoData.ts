import type { Board, User } from "../types";

export const demoUsers: User[] = [
  {
    id: 1,
    firstName: "Emily",
    lastName: "Chen",
    email: "emily@example.com",
    image: "https://i.pravatar.cc/100?img=47",
  },
  {
    id: 2,
    firstName: "Alex",
    lastName: "Morgan",
    email: "alex@example.com",
    image: "https://i.pravatar.cc/100?img=12",
  },
  {
    id: 3,
    firstName: "Jordan",
    lastName: "Lee",
    email: "jordan@example.com",
    image: "https://i.pravatar.cc/100?img=32",
  },
];
const now = new Date().toISOString().slice(0, 10);


export const demoBoards: Board[] = [
  {
    id: "product-launch",
    name: "Product launch",
    description: "Plan, build and ship the next big thing.",
    createdAt: new Date().toISOString(),
    columns: [
      { id: "todo", title: "To Do", taskIds: ["t1", "t2"] },
      { id: "progress", title: "In Progress", taskIds: ["t3"] },
      { id: "review", title: "Review", taskIds: ["t4"] },
      { id: "done", title: "Done", taskIds: ["t5"] },
    ],
    tasks: [
      {
        id: "t1",
        title: "Map the onboarding journey",
        description:
          "Outline the first-time user experience and key activation moments.",
        assigneeId: 1,
        priority: "High",
        labels: [{ id: "l1", name: "Product", color: "#e8eaff" }],
        dueDate: now,
        createdAt: new Date().toISOString(),
        columnId: "todo",
      },
      {
        id: "t2",
        title: "Prepare launch checklist",
        description: "Collect all pre-launch tasks in one place.",
        assigneeId: 2,
        priority: "Medium",
        labels: [{ id: "l2", name: "Planning", color: "#fff0d9" }],
        dueDate: "",
        createdAt: new Date().toISOString(),
        columnId: "todo",
      },
      {
        id: "t3",
        title: "Design dashboard widgets",
        description:
          "Create a clean and useful overview for workspace members.",
        assigneeId: 1,
        priority: "High",
        labels: [{ id: "l3", name: "Design", color: "#e2f5ee" }],
        dueDate: "",
        createdAt: new Date().toISOString(),
        columnId: "progress",
      },
      {
        id: "t4",
        title: "Review empty states",
        description: "Check all empty states and improve helpfulness.",
        assigneeId: 3,
        priority: "Low",
        labels: [{ id: "l3", name: "Design", color: "#e2f5ee" }],
        dueDate: "",
        createdAt: new Date().toISOString(),
        columnId: "review",
      },
      {
        id: "t5",
        title: "Set up project workspace",
        description: "Create the initial project structure.",
        assigneeId: 2,
        priority: "Low",
        labels: [],
        dueDate: "",
        createdAt: new Date().toISOString(),
        columnId: "done",
      },
    ],
  },
];
