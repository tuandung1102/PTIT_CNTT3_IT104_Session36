import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";

interface Task {
  id: string;
  taskName: string;
  priority: "low" | "medium" | "high";
}

interface TaskFormProps {
  onAdd: (taskName: string, priority: "low" | "medium" | "high") => void;
  onUpdate: (
    id: string,
    taskName: string,
    priority: "low" | "medium" | "high"
  ) => void;
  editingTask: Task | null;
  onCancelEdit?: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({
  onAdd,
  onUpdate,
  editingTask,
  onCancelEdit,
}) => {
  const [error, setError] = useState<string>("");
  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");

  useEffect(() => {
    if (editingTask) {
      setTaskName(editingTask.taskName);
      setPriority(editingTask.priority);
    } else {
      setTaskName("");
      setPriority("medium");
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (taskName.trim() === "") {
      setError("Công việc không được bỏ trống");
      return;
    }

    if (editingTask) {
      onUpdate(editingTask.id, taskName.trim(), priority);
    } else {
      onAdd(taskName.trim(), priority);
    }

    setTaskName("");
    setPriority("medium");
    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 items-center bg-white p-4 rounded-2xl shadow-md"
    >
      <TextField
        label={error || (editingTask ? "Cập nhật công việc" : "Công việc mới")}
        variant="outlined"
        size="small"
        value={taskName}
        onChange={(e) => {
          setTaskName(e.target.value);
          if (e.target.value.trim() !== "") setError("");
        }}
        error={!!error}
        className="flex-1"
      />

      <FormControl size="small" className="w-36">
        <InputLabel>Ưu tiên</InputLabel>
        <Select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as "low" | "medium" | "high")
          }
          label="Ưu tiên"
        >
          <MenuItem value="low">Thấp</MenuItem>
          <MenuItem value="medium">Trung bình</MenuItem>
          <MenuItem value="high">Cao</MenuItem>
        </Select>
      </FormControl>

      <Button
        type="submit"
        variant="contained"
        color="primary"
      >
        {editingTask ? "Cập nhật" : "Thêm"}
      </Button>

      {editingTask && onCancelEdit && (
        <Button variant="outlined" color="secondary" onClick={onCancelEdit}>
          Hủy
        </Button>
      )}
    </form>
  );
};

export default TaskForm;