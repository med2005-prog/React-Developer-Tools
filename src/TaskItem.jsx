function TaskItem({ task, onToggle }) {
  // BUG: Displaying 'completed' status directly as a string or incorrectly
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <span onClick={() => onToggle(task.id)}>
        {task.text}
      </span>
      {/* BUG: status might not update visually if onToggle mutates state incorrectly in App */}
      <span className="status">({task.completed ? 'done' : 'pending'})</span>
    </li>
  );
}

export default TaskItem;
