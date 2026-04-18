import { useContext, useEffect } from "react";

import Board from "./components/board/Board";
import TaskModal from "./components/modal/TaskModal";

import { TaskContext, TaskProvider } from "./context/TaskContext";
import { columns, getTasks } from "./data/taskData";

const AppContent = () => {
  const { state, actions } = useContext(TaskContext);

  useEffect(() => {
    actions.initTasks(getTasks());
  }, [actions]);

  return (
    <>
      <Board columns={columns} />
      {state.modal.open && (
        <TaskModal
          task={state.modal.editingTask}
          onSubmit={(task) => {
            task.id ? actions.updateTask(task) : actions.addTask(task);
            actions.closeModal();
          }}
          onClose={actions.closeModal}
        />
      )}
    </>
  );
};

export default function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}
