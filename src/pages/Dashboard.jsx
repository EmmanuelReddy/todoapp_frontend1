import { useEffect, useState } from "react";
import API from "../api/axios";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    const { data } = await API.get("/tasks");
    setTasks(data);
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        const { data } = await API.get("/dashboard");
        setStats(data);
        await fetchTasks();
      } catch (err) {
        setError("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    if (!localStorage.getItem("token")) return;
    loadData();
  }, []);

  if (loading) return <p style={center}>Loading dashboard...</p>;
  if (error) return <p style={center}>{error}</p>;

  return (
    <div style={container}>
      <h2>Dashboard Overview</h2>

      <div style={grid}>
        <Card title="Total Tasks" value={stats.total} />
        <Card title="Completed" value={stats.completed} />
        <Card title="Pending" value={stats.pending} />
        <Card title="Overdue" value={stats.overdue} />
        <Card title="Completion Rate" value={`${stats.completionRate}%`} />
      </div>

      <h3 style={{ marginTop: "40px" }}>Priority Distribution</h3>

      <div style={grid}>
        <Card title="High" value={stats.priorityDistribution.High} />
        <Card title="Medium" value={stats.priorityDistribution.Medium} />
        <Card title="Low" value={stats.priorityDistribution.Low} />
      </div>

      <TaskForm onTaskCreated={fetchTasks} />

      <h3 style={{ marginTop: "40px" }}>Your Tasks</h3>

      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          refresh={fetchTasks}
        />
      ))}
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={cardStyle}>
      <h4>{title}</h4>
      <p style={{ fontSize: "24px", fontWeight: "bold" }}>{value}</p>
    </div>
  );
}

const container = {
  padding: "40px",
  maxWidth: "1100px",
  margin: "0 auto"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  marginTop: "20px"
};

const cardStyle = {
  padding: "20px",
  borderRadius: "12px",
  backgroundColor: "#fff",
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  border: "1px solid #eee"
};

const center = {
  textAlign: "center",
  marginTop: "100px"
};

export default Dashboard;
