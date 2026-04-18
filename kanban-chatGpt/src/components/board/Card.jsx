import { useContext } from "react";
import { TaskContext } from "../../context/TAskContext";
import { formatDate } from "../../utils/date";

const Card = ({ task }) => {
  const { actions } = useContext(TaskContext);

  return (
    <div className="bg-white p-4 rounded-lg border">
      <h3 className="font-semibold">{task.title}</h3>
      <p className="text-sm text-gray-600">{task.description}</p>

      <div className="flex justify-between text-xs mt-2">
        <span>{task.tag}</span>
        <span>{formatDate(task.date)}</span>
      </div>

      <div className="flex gap-2 mt-3">
        <button onClick={() => actions.openModal(task)}>Edit</button>
        <button onClick={() => actions.deleteTask(task.id)}>Delete</button>
      </div>
    </div>
  );
};

export default Card;
