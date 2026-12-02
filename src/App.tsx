import { useEffect, useState } from "react";
import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { demoBoards, demoUsers } from "./utils/demoData";
import { fetchUsers } from "./services/users";
import type { Board, User } from "./types";
import BoardRoute from "./pages/BoardRoute";
import NotFound from "./pages/NotFound";

export default function App() {
  const [boards, setBoards] = useLocalStorage<Board[]>(
    "taskflow-boards-v1",
    demoBoards,
  );
  const [users, setUsers] = useState<User[]>(demoUsers);
  const [apiState, setApiState] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    fetchUsers()
      .then((data) => {
        setUsers(data);
        setApiState("ready");
      })
      .catch(() => setApiState("error"));
  }, []);

  function createBoard() {
    const name = prompt("Name your new board");
    if (!name?.trim()) return;

    const board: Board = {
      id: crypto.randomUUID(),
      name: name.trim(),
      description: "A fresh space for your next project.",
      createdAt: new Date().toISOString(),
      columns: [
        { id: "todo", title: "To Do", taskIds: [] },
        { id: "progress", title: "In Progress", taskIds: [] },
        { id: "review", title: "Review", taskIds: [] },
        { id: "done", title: "Done", taskIds: [] },
      ],
      tasks: [],
    };
    setBoards((prev) => [...prev, board]);
    navigate(`/board/${board.id}`);
  }

  function updateBoard(updated: Board) {
    setBoards((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
  }

  function deleteBoard(id: string) {
    if (!confirm("Delete this board and all its tasks?")) return;
    setBoards((prev) => prev.filter((b) => b.id !== id));
    navigate("/");
  }
  return (
    <Routes>
      <Route
        element={
          <Layout
            boards={boards}
            onCreate={createBoard}
            search={search}
            setSearch={setSearch}
          />
        }
      >
        <Route
          path="/"
          element={<Dashboard boards={boards} onCreate={createBoard} />}
        />
        <Route
          path="/board/:boardId"
          element={
            <BoardRoute
              boards={boards}
              users={users}
              search={search}
              updateBoard={updateBoard}
              deleteBoard={deleteBoard}
              apiState={apiState}
              retry={() => {
                setApiState("loading");
                fetchUsers()
                  .then((d) => {
                    setUsers(d);
                    setApiState("ready");
                  })
                  .catch(() => setApiState("error"));
              }}
            />
          }
        />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
