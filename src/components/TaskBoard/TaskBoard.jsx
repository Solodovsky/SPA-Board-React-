import { useMemo, useState } from "react";
import TaskCard from "../TaskCard/TaskCard.jsx";
import {
  buildFilterTags,
  normalizeStack,
} from "../../utils/taskUtils";
import styles from "./TaskBoard.module.scss";

export default function TaskBoard({ tasks, onRemoveTask }) {
  const [activeTag, setActiveTag] = useState(null);

  const filterTags = useMemo(() => buildFilterTags(tasks), [tasks]);

  const resolvedActiveTag = useMemo(() => {
    if (activeTag == null) return null;
    const tagNorm = normalizeStack(activeTag);
    const stillInFilterBar = filterTags.some(
      (t) => normalizeStack(t) === tagNorm,
    );
    return stillInFilterBar ? activeTag : null;
  }, [activeTag, filterTags]);

  const filteredTasks = useMemo(() => {
    if (resolvedActiveTag == null) return tasks;
    const tag = normalizeStack(resolvedActiveTag);
    return tasks.filter((t) => normalizeStack(t.stack) === tag);
  }, [tasks, resolvedActiveTag]);

  return (
    <section className={styles.root} aria-label="Список задач">
      <div className={styles.filters} role="group" aria-label="Фильтр по стеку">
        <span className={styles.filtersLabel}>Фильтр:</span>
        <button
          type="button"
          className={`${styles.tag} ${resolvedActiveTag == null ? styles.tagActive : ""}`}
          onClick={() => setActiveTag(null)}
        >
          Все
        </button>
        {filterTags.map((tag) => (
          <button
            key={normalizeStack(tag)}
            type="button"
            className={`${styles.tag} ${
              resolvedActiveTag != null &&
              normalizeStack(resolvedActiveTag) === normalizeStack(tag)
                ? styles.tagActive
                : ""
            }`}
            onClick={() => setActiveTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className={styles.cards}>
        {filteredTasks.length === 0 ? (
          <p className={styles.empty}>
            {tasks.length === 0
              ? "Пока нет задач — создайте первую слева."
              : "Нет задач для выбранного фильтра."}
          </p>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} onRemove={onRemoveTask} />
          ))
        )}
      </div>
    </section>
  );
}
