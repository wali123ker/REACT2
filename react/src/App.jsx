import TaskForm from "./components/TaskForm";
import Column from "./components/Column";
import "./App.css";

function App() {
  return (
    <div>
      <h1>Gestor de Tareas</h1>
      <TaskForm />

      <div style={{ display: "flex", gap: "20px" }}>
        <Column title="Pendientes" status="Pendiente" />
        <Column title="En Progreso" status="En Progreso" />
        <Column title="Completadas" status="Done" />
      </div>
    </div>
  );
}

export default App;
