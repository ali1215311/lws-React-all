import { ChevronDown } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import useClickOutside from "../hooks/useClickOutside";

const FilterDropDown = ({ dropDown, onFilter }) => {
  const [open, setOpen] = useState(false);
  const dropDownRef = useRef();

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);
  useClickOutside(dropDownRef, handleClose);

  return (
    <>
      <div className="dropdown" ref={dropDownRef}>
        <button
          className="btn btn-outline flex h-8 items-center px-3 text-xs"
          onClick={() => setOpen((prev) => !prev)}
        >
          {dropDown.title}
          <ChevronDown className="ml-2 h-3 w-3" />
        </button>

        <div
          className={`dropdown-content card scroll max-h-[30vh] overflow-y-auto p-2 ${open ? "show" : ""}`}
        >
          <div className="space-y-1">
            {dropDown.data.map((option) =>
              dropDown.type === "multi" ? (
                <label
                  key={option.label}
                  className="hover:bg-accent flex cursor-pointer items-center gap-2 rounded p-2"
                  onChange={(e) => {
                    onFilter(e, dropDown, option);
                    setOpen(false);
                  }}
                >
                  <input type="checkbox" className="border-input rounded" />
                  <span className="text-sm">{option.label}</span>
                </label>
              ) : (
                <button
                  key={option.label}
                  className="hover:bg-accent flex w-full cursor-pointer items-center gap-2 rounded p-2 text-sm"
                  onClick={(e) => {
                    onFilter(e, dropDown, option);
                    setOpen(false);
                  }}
                >
                  {option.label}
                </button>
              ),
            )}
          </div>
        </div>
      </div>
    </>
  );
};
export default FilterDropDown;
