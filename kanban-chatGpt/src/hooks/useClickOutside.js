import { useEffect } from "react";

export const useClickOutside = (ref, handler) => {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler();
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handler();
      }
    };
    document.addEventListener("click", listener);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", listener);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [ref, handler]);
};
