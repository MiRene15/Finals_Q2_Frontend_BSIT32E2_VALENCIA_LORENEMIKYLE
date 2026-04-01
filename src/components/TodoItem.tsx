import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../types/todo";
import EditTodoModal from "./EditTodoModal";

type TodoItemProps = {
  todo: Todo;
};

export default function TodoItem({ todo }: TodoItemProps) {
  const navigate = useNavigate();
  const { deleteTodo, getArchiveCountdown, oldestIncompleteId, submitting, updateTodo } =
    useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(() => getArchiveCountdown(todo));

  useEffect(() => {
    setCountdown(getArchiveCountdown(todo));

    if (!todo.completed) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setCountdown(getArchiveCountdown(todo));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [todo, getArchiveCountdown]);

  const canComplete = todo.completed || oldestIncompleteId === todo.id;

  const handleToggle = async () => {
    await updateTodo(todo.id, {
      title: todo.title,
      completed: !todo.completed
    });
    navigate("/");
  };

  const handleDelete = async () => {
    await deleteTodo(todo.id);
    navigate("/");
  };

  return (
    <>
      <article className={`todo-card${todo.completed ? " completed" : ""}`}>
        <div className="todo-copy">
          <div className="todo-title-row">
            <h3>{todo.title}</h3>
            <span className={`status-pill ${todo.completed ? "done" : "open"}`}>
              {todo.completed ? "Completed" : "Active"}
            </span>
          </div>
          <p className="todo-meta">
            Created {new Date(todo.createdAtUtc).toLocaleString()}
          </p>
          <p className="todo-hash">Hash tail: {todo.hash.slice(-12)}</p>
          {todo.completed && countdown !== null ? (
            <p className="archive-text">Shadow archive in {countdown}s</p>
          ) : null}
          {!todo.completed && !canComplete ? (
            <p className="warning-text">
              FIFO lock: finish the oldest active task before this one.
            </p>
          ) : null}
        </div>

        <div className="todo-actions">
          <button type="button" onClick={handleToggle} disabled={!canComplete || submitting}>
            {todo.completed ? "Reopen" : "Toggle"}
          </button>
          <button
            className="ghost-button"
            type="button"
            onClick={() => setIsEditing(true)}
            disabled={submitting}
          >
            Edit
          </button>
          <button
            className="danger-button"
            type="button"
            onClick={handleDelete}
            disabled={submitting}
          >
            Delete
          </button>
        </div>
      </article>

      {isEditing ? <EditTodoModal todo={todo} onClose={() => setIsEditing(false)} /> : null}
    </>
  );
}
