import React, { useState } from 'react';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Estudar React Native', completed: true },
    { id: '2', title: 'Entregar o projeto', completed: false },
    { id: '3', title: 'Beber água', completed: false },
  ]);

  const handleAddTask = (title) => {
    const newTask = {
      id: Date.now().toString(),
      title: title,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleEditTask = (id, newTitle) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const taskFunctions = {
    addTask: handleAddTask,
    toggleTask: handleToggleTask,
    editTask: handleEditTask,
    deleteTask: handleDeleteTask,
  };

  return <AppNavigator tasks={tasks} taskFunctions={taskFunctions} />;
}
