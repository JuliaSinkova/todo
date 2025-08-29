import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "@/shared/redux/slices/todos";

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
