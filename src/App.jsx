import Header from "./components/Header/Header.jsx";
import TaskBoard from "./components/TaskBoard/TaskBoard.jsx";
import TaskFormPanel from "./components/TaskFormPanel/TaskFormPanel.jsx";
import { useTasks } from "./hooks/useTasks";
import styles from "./App.module.scss";

export default function App() {
  const { tasks, addTask, removeTask } = useTasks();

  return (
    <div className={styles.app}>
      <Header />
      <TaskFormPanel tasks={tasks} onAddTask={addTask} />
      <TaskBoard tasks={tasks} onRemoveTask={removeTask} />
    </div>
  );
}
