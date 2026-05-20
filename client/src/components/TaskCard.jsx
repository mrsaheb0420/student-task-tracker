import React from "react";

const TaskCard = ({ task, onDelete, onEdit }) => {
  const isOverdue =
    new Date(task.dueDate) < new Date() &&
    task.status !== "Completed";

  return (
    <div className="task-card">
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>
        <strong>Due:</strong>{" "}
        {new Date(task.dueDate).toLocaleDateString()}
      </p>

      <p>
        <strong>Status:</strong> {task.status}
      </p>

      <p>
        <strong>Priority:</strong> {task.priority}
      </p>

      {isOverdue && <span className="overdue">Overdue</span>}

      <div className="task-buttons">
        <button onClick={() => onEdit(task)}>Edit</button>

        <button onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;