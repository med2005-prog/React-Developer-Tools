import { useState } from 'react';
import TaskList from './TaskList';
import './index.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Install React DevTools', completed: true },
    { id: 3, text: 'Debug the app', completed: false }
  ]);

  // BUG: mutation of state directly instead of returning new state
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="App">
      <h1>Task Manager</h1>
      <TaskList tasks={tasks} onToggle={toggleTask} />
    </div>
  );
}

export default App;
