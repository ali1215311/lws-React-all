import { columns } from "../../data/taskData";
import TaskCol from "./TaskCol";

const Board = () => {
  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8 min-h-0">
      <div className="flex flex-col gap-6 xl:flex-row h-full">
        {columns.map((col) => (
          <TaskCol key={col.id} column={col} />
        ))}
      </div>
    </div>
  );
};
export default Board;
