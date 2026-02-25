import API from "../api/axios";

function TaskCard({ task, refresh }) {

  const toggleStatus = async () => {
    await API.put(`/tasks/${task._id}`, {
      status: task.status === "Pending" ? "Completed" : "Pending"
    });
    refresh();
  };

  const deleteTask = async () => {
    await API.delete(`/tasks/${task._id}`);
    refresh();
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div style={cardStyle}>
      <h4>{task.title}</h4>

      <p>Priority: {task.priority}</p>
      <p>Status: {task.status}</p>

      {task.status === "Pending" && task.deadline && (
        <p style={{ color: "orange" }}>
          Due: {formatDate(task.deadline)}
        </p>
      )}

      {task.status === "Completed" && task.completedAt && (
        <p style={{ color: "green" }}>
          Completed At: {formatDate(task.completedAt)}
        </p>
      )}

      <button onClick={toggleStatus}>
        Toggle Status
      </button>

      <button onClick={deleteTask} style={{ marginLeft: "10px" }}>
        Delete
      </button>
    </div>
  );
}

const cardStyle = {
  padding: "15px",
  backgroundColor: "#fff",
  marginTop: "10px",
  borderRadius: "10px",
  border: "1px solid #eee"
};

export default TaskCard;