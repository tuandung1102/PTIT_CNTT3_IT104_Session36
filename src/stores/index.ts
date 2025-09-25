import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from '../components/TaskSlice'

export const store = configureStore({
    reducer:{
        tasks: tasksReducer,
    },
devTools:true,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;