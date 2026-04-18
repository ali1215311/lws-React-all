import { ChevronDown } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import useClickOutside from "../hooks/useClickOutside";

const DropDown = ({ options, onSort }) => {
  const [open, setOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(options.data[0]);
  const dropDownRef = useRef();

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);
  useClickOutside(dropDownRef, handleClose);

  const handleClick = (option) => {
    onSort(option.value);
    setSelectedOption(option);
    setOpen(false);
  };

  return (
    <>
      <div className="dropdown" ref={dropDownRef}>
        <button
          className="btn btn-outline h-9 text-sm"
          onClick={() => setOpen((prev) => !prev)}
        >
          {selectedOption.label}
          <ChevronDown className="ml-2 h-3 w-3" />
        </button>
        <div className={`dropdown-content card p-2 ${open ? "show" : ""}`}>
          {options.data.map((option) =>
            options.type === "multi" ? (
              <></>
            ) : (
              <button
                key={option.label}
                className="hover:bg-accent w-full rounded p-2 text-left text-sm"
                onClick={() => handleClick(option)}
              >
                {option.label}
              </button>
            ),
          )}
        </div>
      </div>
    </>
  );
};
export default DropDown;
