import { useState } from "react";
import Board from "./board/Board";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import TaskModal from "./components/TaskModal";
import { TaskContext } from "./context/TaskContext";
import { getTasks } from "./data/taskData";

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(false);
  const [taskList, setTaskList] = useState(getTasks());
  const [searchText, setSearchText] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tag: "design",
    date: "",
    status: "todo",
  });

  const handleClose = () => {
    setIsModalOpen(false);
    setFormData({
      title: "",
      description: "",
      tag: "design",
      date: "",
      status: "todo",
    });
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (editingTask) {
      setTaskList((prev) => {
        return [
          ...prev.map((t) => {
            if (t.id === formData.id) {
              return { ...formData };
            } else {
              return { ...t };
            }
          }),
        ];
      });
    } else {
      setTaskList((prev) => [
        ...prev,
        { id: crypto.randomUUID(), ...formData },
      ]);
    }
    setIsModalOpen(false);
    setFormData({
      title: "",
      description: "",
      tag: "design",
      date: "",
      status: "todo",
    });
  };
  return (
    <TaskContext
      value={{
        taskList,
        setTaskList,
        setIsModalOpen,
        editingTask,
        setEditingTask,
        formData,
        setFormData,
        searchText,
        setSearchText,
      }}
    >
      <div className="relative">
        <div className="min-h-screen flex flex-col lg:flex-row">
          <Sidebar />
          <main className="flex-1 flex flex-col min-h-0">
            <Header />
            <Board />
          </main>
        </div>
        {isModalOpen && (
          <TaskModal
            onClose={handleClose}
            onAddTask={handleAddTask}
            editing={editingTask}
          />
        )}
      </div>
    </TaskContext>
  );
};
export default App;
