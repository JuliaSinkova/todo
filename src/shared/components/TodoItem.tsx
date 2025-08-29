import { Pencil, Square, SquareCheck, Star, Trash } from "lucide-react";
import { useDispatch } from "react-redux";
import { categories } from "../lib/constants";
import clsx from "clsx";
import { todo } from "node:test";
import { truncateText } from "../lib/textUtils";

interface TodoItemProps {
  title: string;
  isComplete: boolean;
  category: number;
  onRemove: () => void;
  onComplete: () => void;
  onEdit: () => void;
}

export default function TodoItem({
  title,
  category,
  onRemove,
  onEdit,
  isComplete,
  onComplete,
}: TodoItemProps) {
  const todoCategory = categories.find((item) => item.id === category);
  const IconComponent = todoCategory?.icon;
  return (
    <div
      onClick={onEdit}
      className={
        "m-3 flex text-2xl relative rounded-xl border-2 py-5 px-3 items-center justify-between gap-5 w-[900px]"
      }
      style={{ backgroundColor: todoCategory?.color }}
    >
      <div className="flex items-center gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onComplete();
          }}
        >
          {isComplete ? <SquareCheck /> : <Square />}
        </button>
        {IconComponent && <IconComponent />}
        <span className={`${isComplete && "line-through"}`}>
          {truncateText(title, 55)}{" "}
        </span>
      </div>
      <div className="flex gap-3">
     
        <button className="cursor-pointer" onClick={onEdit}>
          <Pencil />
        </button>
        <button
          className="cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        >
          <Trash />
        </button>
      </div>
    </div>
  );
}
