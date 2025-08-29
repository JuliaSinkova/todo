import { useForm, SubmitHandler } from "react-hook-form";
import { useEffect, useState } from "react";
import { add, edit, ITodoItem } from "../redux/slices/todos";
import { nanoid } from "@reduxjs/toolkit";
import { Pencil, X } from "lucide-react";
import { getCurrentDateTime } from "../lib/dateUtils";
import { categories } from "../lib/constants";
import clsx from "clsx";
import { useAppDispatch } from "../hooks/redux";

interface TodoModalProps {
  onClose: () => void;
  todo: ITodoItem | null;
}
type Inputs = {
  title: string;
  description: string;
  category: number;
};

export default function TodoModal({ onClose, todo }: TodoModalProps) {
  const [activeCategory, setActiveCategory] = useState(
    todo ? todo.category : 1
  );

  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    setFocus,
    setValue,
    formState: { errors },
  } = useForm<Inputs>();
  useEffect(() => {
    if (todo) {
      setValue("title", todo.title);
      setValue("description", todo.description);
      setValue("category", todo.category);
      setActiveCategory(todo.category);
    } else {
      setValue("category", 1);
      setActiveCategory(1);
    }
  }, [todo, setValue]);
  const onSubmit: SubmitHandler<Inputs> = (data) => {
    const newTodo: ITodoItem = {
      ...data,
      id: todo ? todo.id : nanoid(),
      complete: todo ? todo.complete : false,
      category: activeCategory,
    };

    if (todo) {
      dispatch(edit(newTodo));
    } else {
      dispatch(add(newTodo));
    }
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="h-dvh w-dvw fixed top-0 left-0 z-20 bg-[rgba(0,0,0,0.3)] flex justify-center items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-fit h-fit bg-white border-2 relative opacity-100 p-7 flex rounded-lg"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 cursor-pointer"
        >
          <X />
        </button>

        <form
          className="flex flex-col w-full h-full p-5 gap-5 items-center"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex gap-1 items-center m-5 w-full justify-center relative">
            <input
              className="text-xl text-center outline-none inline-block min-w-[300px]"
              defaultValue={
                todo ? todo.title : `Новая задача ${getCurrentDateTime()}`
              }
              {...register("title", {
                required: "Название задачи обязательно",
              })}
            />

            <button
              className="cursor-pointer"
              type="button"
              onClick={() => setFocus("title")}
            >
              <Pencil size={20} />{" "}
            </button>
            {errors.title && (
              <span className="text-red-500 absolute top-7">
                {errors.title.message}
              </span>
            )}
          </div>
          <div className="flex gap-2">
            {categories.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  onClick={() => {
                    setActiveCategory(item.id);
                    setValue("category", item.id);
                  }}
                  key={item.id}
                  className={clsx(
                    "flex items-center gap-2 cursor-pointer rounded-xl p-2 border-2",
                    activeCategory === item.id
                      ? `border-black`
                      : "border-transparent"
                  )}
                  style={{ backgroundColor: item.color }}
                  type="button"
                >
                  {item.label} <IconComponent size={20} />{" "}
                </button>
              );
            })}
          </div>
          <textarea
            className="border-2 mt-5 w-full border-gray-500 rounded-xl p-3 focus:outline-amber-300"
            defaultValue="test"
            {...register("description")}
          />
          <div className="flex justify-between w-[200px]">
            <button
              type="submit"
              className="bg-amber-300 cursor-pointer border-2 w-[70px] rounded-lg p-2 "
            >
              Save
            </button>
            <button
              onClick={onClose}
              className="w-[70px] cursor-pointer border-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
