export const initialState = {
  tasks: [],
  search: "",
  modal: {
    open: false,
    editingTask: null,
  },
};

export function taskReducer(state, action) {
  switch (action.type) {
    case "INIT_TASKS":
      return { ...state, tasks: action.payload };

    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.payload] };

    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };

    case "MOVE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id
            ? { ...t, status: action.payload.status }
            : t
        ),
      };

    case "SET_SEARCH":
      return { ...state, search: action.payload };

    case "OPEN_MODAL":
      return {
        ...state,
        modal: { open: true, editingTask: action.payload || null },
      };

    case "CLOSE_MODAL":
      return {
        ...state,
        modal: { open: false, editingTask: null },
      };

    default:
      return state;
  }
}
