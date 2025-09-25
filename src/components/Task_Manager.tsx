import { useEffect, useState } from "react";
import TaskForm from "./TaskForm/TaskForm";
import TaskList from "./TaskList/TaskList";
import axios from "axios";
import TaskFilter from "./TaskFilter/TaskFilter";
import { CircularProgress } from "@mui/material";

interface Task {
  id: string;
  taskName: string;
  completed?: boolean;
  priority: "low" | "medium" | "high";
}

const Task_Manager = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:8080/tasks");
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const [filters, setFilters] = useState({
    status: "all",
    priority: "all",
    search: "",
  });

  const handleAdd = async (
    taskName: string,
    priority: "low" | "medium" | "high"
  ) => {
    try {
      await axios.post("http://localhost:8080/tasks", {
        taskName,
        completed: false,
        priority,
      });
      fetchData();
    } catch (error) {
      console.log(error);
    }
  };

  const handleToggle = async (id: string) => {
    try {
      const task = tasks.find((t) => t.id === id);
      if (!task) return;
      await axios.patch(`http://localhost:8080/tasks/${id}`, {
        completed: !task.completed,
      });
      fetchData();
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = async (
    id: string,
    taskName: string,
    priority: "low" | "medium" | "high"
  ) => {
    try {
      await axios.patch(`http://localhost:8080/tasks/${id}`, {
        taskName,
        priority,
      });
      setEditingTask(null);
      fetchData();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`http://localhost:8080/tasks/${id}`);
      fetchData();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredTasks = tasks.filter((t) => {
    const matchStatus =
      filters.status === "all" ||
      (filters.status === "completed" && t.completed) ||
      (filters.status === "active" && !t.completed);

    const matchPriority =
      filters.priority === "all" || t.priority === filters.priority;

    const matchSearch = (t.taskName || "")
      .toLowerCase()
      .includes(filters.search.toLowerCase());

    return matchStatus && matchPriority && matchSearch;
  });

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center">📝 Task Manager</h1>
      <TaskForm
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        editingTask={editingTask}
      />
      <TaskFilter
        status={filters.status}
        priority={filters.priority}
        search={filters.search}
        onStatusChange={(status) => setFilters({ ...filters, status })}
        onPriorityChange={(priority) => setFilters({ ...filters, priority })}
        onSearchChange={(search) => setFilters({ ...filters, search })}
      />
      <div>
        {filteredTasks.map((task) => (
          <TaskList
            key={task.id}
            {...task}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={(task) => setEditingTask(task)}
          />
        ))}
      </div>

      {loading && (
        <div className="absolute inset-0 bg-[#484949] bg-opacity-50 flex items-center justify-center z-50">
          <CircularProgress size={60} sx={{ color: "#2196f3" }} />
        </div>
      )}
    </div>
  );
};

export default Task_Manager;