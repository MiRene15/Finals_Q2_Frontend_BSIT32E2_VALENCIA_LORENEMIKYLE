import AddTodoForm from "../components/AddTodoForm";
import TodoList from "../components/TodoList";
import { useTodos } from "../hooks/useTodos";

export default function TodoPage() {
  const { todos, loading, error, chainStatus, activeCount } = useTodos();

  return (
    <div className="content-grid">
      <section className="hero-card">
        <p className="eyebrow">Todo Control Room</p>
        <h2>Route-aware CRUD with Focus-Flow rules and chain verification.</h2>
        <p>
          This frontend talks to the Q1 backend, respects the five-task capacity, enforces FIFO
          completion, and reflects the timed shadow archive.
        </p>
        <div className="hero-metrics">
          <div>
            <span>Total tasks</span>
            <strong>{todos.length}</strong>
          </div>
          <div>
            <span>Active tasks</span>
            <strong>{activeCount}</strong>
          </div>
          <div>
            <span>Chain state</span>
            <strong>{chainStatus.isValid ? "Verified" : "Tampered"}</strong>
          </div>
        </div>
      </section>

      <AddTodoForm />

      {loading ? <section className="panel">Loading todos...</section> : null}
      {error ? <section className="panel error-panel">{error}</section> : null}
      {!loading ? <TodoList todos={todos} /> : null}
    </div>
  );
}
