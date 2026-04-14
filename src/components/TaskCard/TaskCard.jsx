import IconButton from "../IconButton/IconButton.jsx";
import TrashIcon from "../icons/TrashIcon/TrashIcon.jsx";
import styles from "./TaskCard.module.scss";

export default function TaskCard({ task, onRemove }) {
  return (
    <article className={styles.root}>
      <IconButton
        className={styles.delete}
        ariaLabel="Удалить задачу"
        onClick={() => onRemove(task.id)}
      >
        <TrashIcon />
      </IconButton>
      <span className={styles.stack}>{task.stack}</span>
      <h3 className={styles.title}>{task.title}</h3>
      {task.description ? (
        <p className={styles.desc}>{task.description}</p>
      ) : (
        <p className={styles.descMuted}>Без описания</p>
      )}
    </article>
  );
}
