import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskCard = ({ task }) => {
  const { deleteTask, moveTask } = useContext(TaskContext);

  const priorityStyle =
    task.priority === "Alta"
      ? { border: "2px solid red" }
      : {};

  return (
    <div style={priorityStyle} className="card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>Prioridad: {task.priority}</p>

      <button onClick={() => deleteTask(task.id)}>Borrar</button>

      {task.status !== "Pendiente" && (
        <button onClick={() => moveTask(task.id, "Pendiente")}>
          ⬅
        </button>
      )}

      {task.status === "Pendiente" && (
        <button onClick={() => moveTask(task.id, "En Progreso")}>
          ➡
        </button>
      )}

      {task.status === "En Progreso" && (
        <button onClick={() => moveTask(task.id, "Done")}>
          ➡
        </button>
      )}
    </div>
  );
};

export default TaskCard;
