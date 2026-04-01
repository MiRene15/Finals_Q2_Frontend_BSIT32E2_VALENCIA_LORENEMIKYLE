import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";

type AddTodoValues = {
  title: string;
};

export default function AddTodoForm() {
  const navigate = useNavigate();
  const { addTodo, hasCapacity, activeCount, submitting } = useTodos();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<AddTodoValues>();

  const onSubmit = handleSubmit(async ({ title }) => {
    await addTodo(title);
    reset();
    navigate("/");
  });

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Add Todo</p>
          <h2>Focus-Flow intake</h2>
        </div>
        <span className="badge">{activeCount}/5 active</span>
      </div>

      <form className="todo-form" onSubmit={onSubmit}>
        <label htmlFor="title">Task title</label>
        <input
          id="title"
          type="text"
          placeholder="Ship the React Todo app"
          {...register("title", {
            required: "A task title is required.",
            validate: (value) =>
              value.trim().length > 0 || "A task title cannot be empty."
          })}
        />
        {errors.title ? <p className="field-error">{errors.title.message}</p> : null}

        {!hasCapacity ? (
          <p className="warning-text">
            Capacity reached. Complete or archive a task before adding another.
          </p>
        ) : null}

        <button type="submit" disabled={!hasCapacity || isSubmitting || submitting}>
          {!hasCapacity ? "Max capacity reached" : "Add todo"}
        </button>
      </form>
    </section>
  );
}
