import React, { useState } from "react";
import TodoInput from "./component/TodoInput";
import TodoList from "./component/TodoList";
import "./App.css"; 

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    if(task.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: task, completed: false }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="container">
      <h1>Todo App 📄✍️</h1>
      
      <TodoInput addTask={addTask} />

      <TodoList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />
    </div>
  );
}

export default App;
