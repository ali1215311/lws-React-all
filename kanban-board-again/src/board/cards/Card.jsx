import { useContext, useRef, useState } from "react";
import { TaskContext } from "../../context/TaskContext";
import { useClickOutside } from "../../hooks/useClickOutside";
import { formatDate } from "../../utils/date";
import CardAction from "./CardAction";

const Card = ({ task }) => {
  const { setTaskList, setEditingTask, setIsModalOpen, setFormData } =
    useContext(TaskContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef();
  useClickOutside(menuRef, () => {
    setIsMenuOpen(false);
  });

  const handleMove = (e, moveTo) => {
    e.stopPropagation();
    setTaskList((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, status: moveTo } : t))
    );
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    setTaskList((prev) => prev.filter((t) => t.id !== task.id));
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    setIsModalOpen(true);
    setEditingTask(true);
    setIsMenuOpen(false);
    setFormData((prev) => {
      return { ...prev, ...task };
    });
  };
  return (
    <>
      <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow relative">
        <div className="absolute top-4 right-4 text-gray-500" ref={menuRef}>
          <button
            type="button"
            className="p-1 rounded-full hover:bg-gray-100 hover:text-gray-700 focus:outline-none"
            onClick={() => {
              setIsMenuOpen((prev) => !prev);
            }}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 3a1.25 1.25 0 110-2.5A1.25 1.25 0 018 3zm0 6.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm0 6.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
            </svg>
          </button>
          {isMenuOpen && (
            <CardAction
              status={task.status}
              onMove={handleMove}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          )}
        </div>
        <div className="mb-3">
          <h3 className="font-semibold text-gray-900 text-sm">{task.title}</h3>
        </div>
        <p className="text-xs text-gray-600 mb-4">{task.description}</p>
        <div className="flex items-center gap-2 mb-3">
          <span
            className={`inline-block px-2.5 py-1 ${task.tag} text-xs font-medium rounded`}
          >
            {task.tag[0].toUpperCase() + task.tag.slice(1)}
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            ></path>
          </svg>
          {formatDate(task.date)}
        </div>
      </div>
    </>
  );
};
export default Card;
