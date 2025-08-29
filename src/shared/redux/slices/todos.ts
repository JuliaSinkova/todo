import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface ITodoItem {
  id: string;
  title: string;
  description: string;
  complete: boolean;
  category: number;
}

export interface CounterState {
  items: ITodoItem[];
}

const initialState: CounterState = {
  items: [
    {
      id: "1",
      title: "Сделать уборку",
      complete: true,
      category: 2,
      description: "test",
    },
    {
      id: "2",
      title: "Купить хлеб",
      complete: false,
      category: 4,
      description: "белый",
    },
  ],
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    add: (state, action: PayloadAction<ITodoItem>) => {
      state.items.push(action.payload);
    },
    remove: (state, action: PayloadAction<ITodoItem>) => {
      state.items = state.items.filter((item) => item.id != action.payload.id);
    },
    edit: (state, action: PayloadAction<ITodoItem>) => {
      const { id, title, complete, category, description } = action.payload;
      const existingTodo = state.items.find((item) => item.id === id);
      if (existingTodo) {
        existingTodo.category = category;
        existingTodo.complete = complete;
        existingTodo.description = description;
        existingTodo.title = title;
      }
    },
    complete: (state, action: PayloadAction<ITodoItem>) => {
      const { id, complete } = action.payload;
      const existingTodo = state.items.find((item) => item.id === id);
      if (existingTodo) {
        existingTodo.complete = !complete;
      }
    },
    clearCompleted: (state) => {
      state.items = state.items.filter((item) => !item.complete);
    },
  },
});

export const { add, remove, edit, complete, clearCompleted } = counterSlice.actions;

export default counterSlice.reducer;
