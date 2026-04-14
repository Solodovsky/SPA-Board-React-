import { useMemo, useState } from "react";
import {
  buildFilterTags,
  normalizeStack,
  stackSelectValue,
} from "../../utils/taskUtils";
import styles from "./TaskFormPanel.module.scss";

export default function TaskFormPanel({ tasks, onAddTask }) {
  const [title, setTitle] = useState("");
  const [stack, setStack] = useState("");
  const [description, setDescription] = useState("");

  const filterTags = useMemo(() => buildFilterTags(tasks), [tasks]);
  const stackValue = stackSelectValue(stack, filterTags);

  function handleSubmit(e) {
    e.preventDefault();
    const t = title.trim();
    const s = stackValue.trim();
    if (!t || !s) return;

    onAddTask({
      title: t,
      stack: s,
      description: description.trim(),
    });
    setTitle("");
    setStack("");
    setDescription("");
  }

  return (
    <aside className={styles.panel} aria-label="Новая задача">
      <h2 className={styles.title}>Новая задача</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="task-title">Название</label>
          <input
            id="task-title"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Введите название задачи"
            required
            autoComplete="off"
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="task-stack">Стек</label>
          <select
            id="task-stack"
            name="stack"
            value={stackValue}
            onChange={(e) => setStack(e.target.value)}
            required
          >
            <option value="" disabled>
              Выберите стек
            </option>
            {filterTags.map((tag) => (
              <option key={normalizeStack(tag)} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="task-desc">Описание</label>
          <textarea
            id="task-desc"
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Кратко, что нужно сделать"
          />
        </div>
        <button type="submit" className={styles.submit}>
          Создать задачу
        </button>
      </form>
    </aside>
  );
}
