import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from "react";
import { API_BASE_URL } from "../config/api";
import type { ChainStatus, Todo, TodoInput, VerifyChainResponse } from "../types/todo";

type TodoContextValue = {
  todos: Todo[];
  loading: boolean;
  submitting: boolean;
  error: string | null;
  chainStatus: ChainStatus;
  activeCount: number;
  oldestIncompleteId: string | null;
  hasCapacity: boolean;
  fetchTodos: () => Promise<void>;
  addTodo: (title: string) => Promise<Todo>;
  updateTodo: (id: string, updates: TodoInput) => Promise<Todo>;
  deleteTodo: (id: string) => Promise<void>;
  verifyChain: () => Promise<void>;
  getArchiveCountdown: (todo: Todo) => number | null;
};

const TodoContext = createContext<TodoContextValue | undefined>(undefined);

async function requestJson<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init);

  if (!response.ok) {
    let message = "Something went wrong while talking to the Todo API.";

    try {
      const body = (await response.json()) as { message?: string } | string;
      if (typeof body === "string") {
        message = body;
      } else if (body.message) {
        message = body.message;
      }
    } catch {
      if (response.statusText) {
        message = response.statusText;
      }
    }

    throw new Error(message);
  }

  return (await response.json()) as T;
}

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chainStatus, setChainStatus] = useState<ChainStatus>({
    isValid: true,
    message: "Chain has not been verified yet.",
    checkedAt: null
  });
  const archiveTimeoutsRef = useRef<number[]>([]);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await requestJson<Todo[]>(API_BASE_URL);
      const ordered = [...result].sort(
        (left, right) =>
          new Date(left.createdAtUtc).getTime() - new Date(right.createdAtUtc).getTime()
      );
      setTodos(ordered);
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : "Unable to load todos right now."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const verifyChain = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/verify`);
      const body = (await response.json()) as VerifyChainResponse;

      setChainStatus({
        isValid: response.ok && body.isValid,
        message: body.message,
        checkedAt: new Date().toISOString()
      });
    } catch {
      setChainStatus({
        isValid: false,
        message: "Unable to verify the hash chain. Backend may be offline or tampered.",
        checkedAt: new Date().toISOString()
      });
    }
  }, []);

  useEffect(() => {
    void fetchTodos();
  }, [fetchTodos]);

  useEffect(() => {
    if (!loading) {
      void verifyChain();
    }
  }, [todos, loading, verifyChain]);

  useEffect(() => {
    archiveTimeoutsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
    archiveTimeoutsRef.current = [];

    const pendingRefreshes = todos
      .filter((todo) => todo.completed && todo.completedAtUtc)
      .map((todo) => {
        const completedTime = new Date(todo.completedAtUtc as string).getTime();
        const refreshIn = Math.max(completedTime + 15000 - Date.now() + 500, 500);

        return window.setTimeout(() => {
          void fetchTodos();
        }, refreshIn);
      });

    archiveTimeoutsRef.current = pendingRefreshes;

    return () => {
      pendingRefreshes.forEach((timeoutId) => window.clearTimeout(timeoutId));
    };
  }, [todos, fetchTodos]);

  const addTodo = useCallback(async (title: string) => {
    setSubmitting(true);
    setError(null);

    try {
      const todo = await requestJson<Todo>(API_BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, completed: false })
      });

      setTodos((current) => [...current, todo].sort((left, right) => {
        return new Date(left.createdAtUtc).getTime() - new Date(right.createdAtUtc).getTime();
      }));

      return todo;
    } catch (requestError) {
      const message =
        requestError instanceof Error ? requestError.message : "Unable to add the todo.";
      setError(message);
      throw new Error(message);
    } finally {
      setSubmitting(false);
    }
  }, []);

  const updateTodo = useCallback(async (id: string, updates: TodoInput) => {
    setSubmitting(true);
    setError(null);

    try {
      const updatedTodo = await requestJson<Todo>(`${API_BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates)
      });

      setTodos((current) =>
        current
          .map((todo) => (todo.id === id ? updatedTodo : todo))
          .sort(
            (left, right) =>
              new Date(left.createdAtUtc).getTime() - new Date(right.createdAtUtc).getTime()
          )
      );

      return updatedTodo;
    } catch (requestError) {
      const message =
        requestError instanceof Error ? requestError.message : "Unable to update the todo.";
      setError(message);
      throw new Error(message);
    } finally {
      setSubmitting(false);
    }
  }, []);

  const deleteTodo = useCallback(async (id: string) => {
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Unable to delete the selected todo.");
      }

      setTodos((current) => current.filter((todo) => todo.id !== id));
    } catch (requestError) {
      const message =
        requestError instanceof Error ? requestError.message : "Unable to delete the todo.";
      setError(message);
      throw new Error(message);
    } finally {
      setSubmitting(false);
    }
  }, []);

  const activeCount = useMemo(() => todos.filter((todo) => !todo.completed).length, [todos]);

  const oldestIncompleteId = useMemo(
    () => todos.find((todo) => !todo.completed)?.id ?? null,
    [todos]
  );

  const getArchiveCountdown = useCallback((todo: Todo) => {
    if (!todo.completed || !todo.completedAtUtc) {
      return null;
    }

    const completedAt = new Date(todo.completedAtUtc).getTime();
    const remaining = Math.ceil((completedAt + 15000 - Date.now()) / 1000);
    return Math.max(remaining, 0);
  }, []);

  const value = useMemo<TodoContextValue>(
    () => ({
      todos,
      loading,
      submitting,
      error,
      chainStatus,
      activeCount,
      oldestIncompleteId,
      hasCapacity: activeCount < 5,
      fetchTodos,
      addTodo,
      updateTodo,
      deleteTodo,
      verifyChain,
      getArchiveCountdown
    }),
    [
      todos,
      loading,
      submitting,
      error,
      chainStatus,
      activeCount,
      oldestIncompleteId,
      fetchTodos,
      addTodo,
      updateTodo,
      deleteTodo,
      verifyChain,
      getArchiveCountdown
    ]
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export { TodoContext };
