import { useRef, useState } from "react";
import { useClickOutside } from "../hooks/useClickOutside";

const Filter = ({ tags, onFilter, onClear }) => {
  const [isOpen, setIsOpen] = useState(false);
  const filterRef = useRef();

  useClickOutside(filterRef, () => setIsOpen(false));

  return (
    <>
      <div className="relative">
        <button
          type="button"
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 focus:outline-none"
          onClick={() => setIsOpen((prev) => !prev)}
          ref={filterRef}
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
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414V19a1 1 0 01-.553.894l-2 1A1 1 0 0110 20v-6.293L3.293 7.293A1 1 0 013 6.586V4z"
            ></path>
          </svg>
          Filter
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg text-sm text-gray-700 py-2 z-40">
            <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Filter by tag
            </p>

            {tags.map((tag) => (
              <button
                type="button"
                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                key={tag}
                onClick={(e) => onFilter(e, tag, () => setIsOpen(false))}
              >
                {tag[0].toUpperCase() + tag.slice(1)}
              </button>
            ))}
            <button
              type="button"
              className="w-full text-left px-4 py-2 hover:bg-gray-50 border-t border-gray-300"
              onClick={(e) => onClear(e, () => setIsOpen(false))}
            >
              Clear Filter
            </button>
          </div>
        )}
      </div>
    </>
  );
};
export default Filter;
