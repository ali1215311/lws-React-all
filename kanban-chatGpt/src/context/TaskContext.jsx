import { createContext, useMemo, useReducer } from "react";
import { initialState, taskReducer } from "./taskReducer";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const actions = useMemo(
    () => ({
      initTasks: (tasks) => dispatch({ type: "INIT_TASKS", payload: tasks }),

      addTask: (task) => dispatch({ type: "ADD_TASK", payload: task }),

      updateTask: (task) => dispatch({ type: "UPDATE_TASK", payload: task }),

      deleteTask: (id) => dispatch({ type: "DELETE_TASK", payload: id }),

      moveTask: (id, status) =>
        dispatch({ type: "MOVE_TASK", payload: { id, status } }),

      setSearch: (text) => dispatch({ type: "SET_SEARCH", payload: text }),

      openModal: (task) => dispatch({ type: "OPEN_MODAL", payload: task }),

      closeModal: () => dispatch({ type: "CLOSE_MODAL" }),
    }),
    []
  );

  return (
    <TaskContext.Provider value={{ state, actions }}>
      {children}
    </TaskContext.Provider>
  );
};
