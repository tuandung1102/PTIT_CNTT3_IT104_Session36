import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


interface Task{
    id: number;
    taskName: string;
    completed: boolean;
    priority: string;
}

interface TaskState{
    tasks:Task[];
}

const initialState: TaskState={
    tasks: [],
}

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Task>) => {
      state.tasks.push(action.payload);
    },
    removeTask: (state, action: PayloadAction<number>) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
    toggleComplete: (state, action: PayloadAction<number>) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.tasks.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) state.tasks[index] = action.payload;
    },
  },
});

export const { addTask, removeTask, toggleComplete, updateTask } = tasksSlice.actions;
export default tasksSlice.reducer;