import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import useForm from "../hooks/UseForm";

const TaskForm = () => {
  const { addTask } = useContext(TaskContext);

  const { values, handleChange, reset } = useForm({
    title: "",
    description: "",
    priority: "Media"
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      ...values,
      status: "Pendiente"
    };

    addTask(newTask);
    reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Título"
        value={values.title}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Descripción"
        value={values.description}
        onChange={handleChange}
      />
      <select
        name="priority"
        value={values.priority}
        onChange={handleChange}
      >
        <option>Alta</option>
        <option>Media</option>
        <option>Baja</option>
      </select>

      <button type="submit">Añadir</button>
    </form>
  );
};

export default TaskForm;
