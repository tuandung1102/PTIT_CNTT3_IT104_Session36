import {
  Checkbox,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import React, { useState } from "react";

interface TaskItemProps {
  id: string;
  taskName: string;
  completed?: boolean;
  priority: "low" | "medium" | "high";
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: {
    id: string;
    taskName: string;
    priority: "low" | "medium" | "high";
  }) => void;
}

const TaskList: React.FC<TaskItemProps> = ({
  id,
  taskName,
  completed,
  priority,
  onToggle,
  onDelete,
  onEdit,
}) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleConfirmDelete = () => {
    onDelete(id);
    setOpen(false);
  };

  return (
    <>
      <div className="flex items-center justify-between bg-white p-3 rounded-xl shadow-sm mb-2">
        <div className="flex items-center gap-3">
          <Checkbox checked={completed} onChange={() => onToggle(id)} />
          <span
            className={`text-sm ${
              completed ? "line-through text-gray-400" : ""
            }`}
          >
            {taskName}
          </span>
          <Chip
            label={priority.toUpperCase()}
            size="small"
            sx={{
              bgcolor:
                priority === "low"
                  ? "success.main"
                  : priority === "medium"
                  ? "warning.main"
                  : "error.main",
              color: "white",
            }}
          />
        </div>
        <div>
          <IconButton onClick={handleOpen} color="error">
            <Delete />
          </IconButton>
          <IconButton
            color="primary"
            onClick={() => onEdit({ id, taskName, priority })}
          >
            <Edit />
          </IconButton>
        </div>
      </div>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>
          <b>Xác nhận</b>
        </DialogTitle>
        <DialogContent>
          Bạn có chắc chắn muốn xóa công việc <b>{taskName}</b> không?
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Hủy
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
          >
            Xóa
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default TaskList;