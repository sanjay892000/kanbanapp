import BoardPage from "./BoardPage";
import type { Board, User } from "../types";
import { useParams } from "react-router-dom";

export default function BoardRoute({
  boards,
  users,
  search,
  updateBoard,
  deleteBoard,
  apiState,
  retry,
}: {
  boards: Board[];
  users: User[];
  search: string;
  updateBoard: (b: Board) => void;
  deleteBoard: (id: string) => void;
  apiState: string;
  retry: () => void;
}) {
  const { boardId } = useParams();
  const board = boards.find((b) => b.id === boardId);
  if (!board)
    return (
      <div className="page not-found">
        <h1>Board not found</h1>
        <p>This board may have been deleted or the link is incorrect.</p>
        <button className="btn primary" onClick={() => location.assign("/")}>
          Back to dashboard
        </button>
      </div>
    );
  return (
    <>
      <BoardPage
        board={board}
        users={users}
        search={search}
        onUpdate={updateBoard}
        onDeleteBoard={() => deleteBoard(board.id)}
      />
      {apiState === "loading" && (
        <div className="api-toast loading-toast">
          Loading team members from DummyJSON…
        </div>
      )}
      {apiState === "error" && (
        <div className="api-toast">
          Couldn’t load team members from DummyJSON. Using demo profiles.{" "}
          <button onClick={retry}>Retry</button>
        </div>
      )}
    </>
  );
}
