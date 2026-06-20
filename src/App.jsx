import { useState, useEffect } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";
import Column from "./components/Column";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks
      ? JSON.parse(savedTasks)
      : [
          { id: 1, title: "Learn React basics", status: "done" },
          { id: 2, title: "Build a Kanban board", status: "in-progress" },
          { id: 3, title: "Deploy to Netlify", status: "todo" },
        ];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      status: "todo",
    };

    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    );
  };

  return (
    <div className="app">
      <h1>MY KANBAN BOARD</h1>

      <TaskForm addTask={addTask} />

      <div className="board">
        <Column
          title="TO DO"
          tasks={tasks.filter((task) => task.status === "todo")}
          deleteTask={deleteTask}
          updateTaskStatus={updateTaskStatus}
        />

        <Column
          title="IN PROGRESS"
          tasks={tasks.filter(
            (task) => task.status === "in-progress"
          )}
          deleteTask={deleteTask}
          updateTaskStatus={updateTaskStatus}
        />

        <Column
          title="DONE"
          tasks={tasks.filter((task) => task.status === "done")}
          deleteTask={deleteTask}
          updateTaskStatus={updateTaskStatus}
        />
      </div>
    </div>
  );
}

export default App;