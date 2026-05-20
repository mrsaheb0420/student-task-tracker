import React from "react";

const Dashboard = ({ tasks }) => {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const overdue = tasks.filter(
    (task) =>
      new Date(task.dueDate) < new Date() &&
      task.status !== "Completed"
  ).length;

  return (
    <div className="dashboard">
      <div className="card">
        <h2>{total}</h2>
        <p>Total</p>
      </div>

      <div className="card">
        <h2>{pending}</h2>
        <p>Pending</p>
      </div>

      <div className="card">
        <h2>{completed}</h2>
        <p>Completed</p>
      </div>

      <div className="card">
        <h2>{overdue}</h2>
        <p>Overdue</p>
      </div>
    </div>
  );
};

export default Dashboard;