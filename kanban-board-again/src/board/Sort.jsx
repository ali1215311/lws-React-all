import { useRef, useState } from "react";
import { useClickOutside } from "../hooks/useClickOutside";

const Sort = ({ onSort, onClear }) => {
  const [isOpen, setIsOpen] = useState(false);
  const sortRef = useRef();

  const handleClose = () => {
    setIsOpen((prev) => !prev);
  };

  useClickOutside(sortRef, () => setIsOpen(false));

  return (
    <>
      <div className="relative">
        <button
          type="button"
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 focus:outline-none"
          onClick={handleClose}
          ref={sortRef}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M8 12h12M12 18h8"
            ></path>
          </svg>
          Sort
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg text-sm text-gray-700 py-2 z-40">
            <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Sort by date
            </p>
            <button
              type="button"
              className="w-full text-left px-4 py-2 hover:bg-gray-50"
              onClick={(e) => onSort(e, "newest", handleClose)}
            >
              Newest first
            </button>
            <button
              type="button"
              className="w-full text-left px-4 py-2 hover:bg-gray-50"
              onClick={(e) => onSort(e, "oldest", handleClose)}
            >
              Oldest first
            </button>
            <button
              type="button"
              className="w-full text-left px-4 py-2 hover:bg-gray-50 border-t border-gray-300"
              onClick={(e) => onClear(e, handleClose)}
            >
              Clear Sort
            </button>
          </div>
        )}
      </div>
    </>
  );
};
export default Sort;
