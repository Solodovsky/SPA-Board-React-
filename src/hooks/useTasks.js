import { useCallback, useEffect, useState } from "react";
import { loadTasks, saveTasks } from "../storage";
import { newId } from "../utils/taskUtils";

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = useCallback(({ title, stack, description }) => {
    setTasks((prev) => [
      { id: newId(), title, stack, description },
      ...prev,
    ]);
  }, []);

  const removeTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { tasks, addTask, removeTask };
}
