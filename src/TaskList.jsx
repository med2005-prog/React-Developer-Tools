import TaskItem from './TaskItem';

function TaskList({ tasks, onToggle }) {
  // BUG: Expects 'tasks' prop, but App passed 'taskList' (it will be undefined and throw an error when calling .map, or we can make it safer to avoid crashing but fail to render).
  if (!tasks) {
    return <p>No tasks available.</p>;
  }

  return (
    <ul>
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} />
      ))}
    </ul>
  );
}

export default TaskList;
