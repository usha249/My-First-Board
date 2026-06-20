import TaskCard from "./TaskCard";

function Column({
  title,
  tasks,
  deleteTask,
  updateTaskStatus,
}) {
  return (
    <div className="column">
      <h2>
        {title} ({tasks.length})
      </h2>

      {tasks.length === 0 ? (
        <p className="empty">No tasks</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            updateTaskStatus={updateTaskStatus}
          />
        ))
      )}
    </div>
  );
}

export default Column;