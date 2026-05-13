import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [hasLoaded, setHasLoaded] = useState(false);

  // Primeiro UseEffect para Capturar Tarefas já salvas.
  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }

    // Esse Estado, serve para evitar que o estado vazio sobrescreva os dados antes da leitura.
    setHasLoaded(true);
  }, []);

  // Esse UseEffect serve para Monitorar alterações e Salva-las.
  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, hasLoaded]);

  const addTask = (taskObj) => {
    setTasks((tasks) => [...tasks, taskObj]);
  };

  const handleCheck = (id) => {
    // Map pois gera um novo Array, com alterações.
    const updatedTasks = tasks.map((i) => {
      if (i.id === id) {
        return { ...i, isDone: !i.isDone };
      }
      return i;
    });

    setTasks(updatedTasks);
  };

  const handleClear = () => {
    // Filter, pois removerá os itens com base numa condição.
    const clearedTasks = tasks.filter((i) => !i.isDone);

    setTasks(clearedTasks);
  };

  return (
    <div className="container">
      <h1>Todo List</h1>
      <Form onAddTask={addTask} />
      <TaskList onCheck={handleCheck} taskList={tasks} />
      <img
        onClick={handleClear}
        className="deleteTasks"
        src="/trash.svg"
        alt=""
      />
    </div>
  );
}

// FORMULÁRIO //
function Form({ onAddTask }) {
  // Descrição
  const [newTask, setNewTask] = useState("");
  // Captura descrição
  function handleTask(e) {
    setNewTask(e.target.value);
  }
  // Ao enviar, chama "onAddTask", uma prop que chama a função AddTask presente em App.
  function handleSubmit(e) {
    e.preventDefault();
    if (newTask.trim() === "") return;
    onAddTask({ id: Date.now(), description: newTask, isDone: false });
    setNewTask(""); // Limpar Input
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        autoFocus="true"
        onChange={handleTask}
        value={newTask}
        placeholder="Your task..."
        type="text"
      ></input>
      <button type="submit">New</button>
    </form>
  );
}

// LISTA DE TAREFAS //
function TaskList({ taskList, onCheck }) {
  return (
    <ul className="task-list">
      {taskList.map((i) => (
        <li
          style={{
            textDecoration: i.isDone && "line-through",
            fontStyle: i.isDone && "italic",
            color: i.isDone &&  "gray"
          }}
          key={i.id}
          className="task-item"
        >
          <img
            onClick={() => onCheck(i.id)}
            src={
              i.isDone
                ? "/circle-complete.svg"
                : "/circle.svg"
            }
          />
          {i.description}
        </li>
      ))}
    </ul>
  );
}
