import { useState } from "react";

const emptyForm = {
  title: "",
  description: "",
  tag: "design",
  date: "",
  status: "todo",
};

const TaskModal = ({ task, onSubmit, onClose }) => {
  const [form, setForm] = useState(() => task ?? emptyForm);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, id: task?.id ?? crypto.randomUUID() });
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl">
        <input name="title" value={form.title} onChange={handleChange} />
        <input
          name="description"
          value={form.description}
          onChange={handleChange}
        />
        <button type="submit">{task ? "Save" : "Add"}</button>
        <button type="button" onClick={onClose}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default TaskModal;
