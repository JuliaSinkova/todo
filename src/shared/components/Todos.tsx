"use client";
import {
  complete,
  remove,
  ITodoItem,
  clearCompleted,
} from "@/shared/redux/slices/todos";
import TodoItem from "./TodoItem";
import TodoModal from "./TodoModal";
import { useState } from "react";
import { Check, Plus, Trash } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { RootState } from "../storeRedux/store";

export default function Todos() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<ITodoItem | null>(null);
  const todos = useAppSelector((state: RootState) => state.todos);
  const dispatch = useAppDispatch();
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTodo(null);
  };

  const completedCount = todos.items.filter((item) => item.complete).length;
  const uncompletedCount = todos.items.filter((item) => !item.complete).length;
  return (
    <div className="flex items-center flex-col mt-7 mb-7">
      {isModalOpen && <TodoModal onClose={closeModal} todo={editingTodo} />}
      <h1 className=" flex gap-3 items-center text-5xl uppercase mb-15">
        Tasky <Check size={50} />
      </h1>
      <div className="flex gap-2">
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex border-2 bg-amber-200 hover:bg-amber-300 p-3 cursor-pointer rounded-xl gap-3 items-center text-xl"
        >
          <Plus /> Добавить задачу
        </button>
        <button
          onClick={() => dispatch(clearCompleted())}
          className="flex border-2 bg-red-200 hover:bg-red-300 p-3 cursor-pointer rounded-xl gap-3 items-center text-xl"
        >
          <Trash /> Очистить выполненные
        </button>
      </div>
      <div className="text-xl mt-10">
        Всего задач: {todos.items.length}, выполнено: {completedCount}, к
        выполнению {uncompletedCount}
      </div>
      <div className="flex justify-center items-center m-7 gap-7"></div>

      {todos.items.length > 0 ? (
        todos.items.map((todo) => (
          <TodoItem
            onComplete={() => dispatch(complete(todo))}
            category={todo.category}
            isComplete={todo.complete}
            onRemove={() => dispatch(remove(todo))}
            onEdit={() => {
              setEditingTodo(todo);
              setIsModalOpen(true);
            }}
            key={todo.id}
            title={todo.title}
          />
        ))
      ) : (
        <div className="text-2xl">У вас пока нет задач ☹️</div>
      )}
    </div>
  );
}
