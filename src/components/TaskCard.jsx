function TaskCard({
  task,
  deleteTask,
  updateTaskStatus,
}) {
  return (
    <div className="task-card">
      <p>{task.title}</p>

      <div className="buttons">
        {task.status === "todo" && (
          <>
            <button
              onClick={() =>
                updateTaskStatus(task.id, "in-progress")
              }
            >
              Start →
            </button>

            <button
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </>
        )}

        {task.status === "in-progress" && (
          <>
            <button
              onClick={() =>
                updateTaskStatus(task.id, "todo")
              }
            >
              ← Back
            </button>

            <button
              onClick={() =>
                updateTaskStatus(task.id, "done")
              }
            >
              Finish →
            </button>

            <button
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </>
        )}

        {task.status === "done" && (
          <>
            <button
              onClick={() =>
                updateTaskStatus(
                  task.id,
                  "in-progress"
                )
              }
            >
              ← Undo
            </button>

            <button
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskCard;