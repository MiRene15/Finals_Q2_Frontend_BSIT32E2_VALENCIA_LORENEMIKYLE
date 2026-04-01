import type { Todo } from "../types/todo";
import TodoItem from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
};

export default function TodoList({ todos }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <section className="panel empty-state">
        <p className="eyebrow">Queue Empty</p>
        <h2>No tasks in the chain</h2>
        <p>Add your first task to start the FIFO workflow.</p>
      </section>
    );
  }

  return (
    <section className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </section>
  );
}
