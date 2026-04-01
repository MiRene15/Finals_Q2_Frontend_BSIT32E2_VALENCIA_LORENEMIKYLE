import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../types/todo";

type EditTodoModalProps = {
  todo: Todo;
  onClose: () => void;
};

type EditTodoValues = {
  title: string;
};

export default function EditTodoModal({ todo, onClose }: EditTodoModalProps) {
  const navigate = useNavigate();
  const { updateTodo, submitting } = useTodos();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<EditTodoValues>({
    defaultValues: {
      title: todo.title
    }
  });

  useEffect(() => {
    reset({ title: todo.title });
  }, [todo, reset]);

  const onSubmit = handleSubmit(async ({ title }) => {
    await updateTodo(todo.id, {
      title,
      completed: todo.completed
    });
    onClose();
    navigate("/");
  });

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-todo-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="panel-header">
          <div>
            <p className="eyebrow">Edit Todo</p>
            <h2 id="edit-todo-title">Refine task details</h2>
          </div>
          <button className="ghost-button" type="button" onClick={onClose}>
            Close
          </button>
        </div>

        <form className="todo-form" onSubmit={onSubmit}>
          <label htmlFor="edit-title">Title</label>
          <input
            id="edit-title"
            type="text"
            {...register("title", {
              required: "A task title is required.",
              validate: (value) =>
                value.trim().length > 0 || "A task title cannot be empty."
            })}
          />
          {errors.title ? <p className="field-error">{errors.title.message}</p> : null}

          <div className="modal-actions">
            <button className="ghost-button" type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting || submitting}>
              Save changes
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
