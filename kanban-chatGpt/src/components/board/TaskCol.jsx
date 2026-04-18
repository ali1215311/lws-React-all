import { useContext, useMemo, useState } from "react";
import { TaskContext } from "../../context/TAskContext";
import Filter from "../controls/Filter";
import Sort from "../controls/Sort";
import Card from "./Card";

const TaskCol = ({ column }) => {
  const { state } = useContext(TaskContext);
  const [filter, setFilter] = useState(null);
  const [sort, setSort] = useState(null);

  const tasks = useMemo(() => {
    let result = state.tasks.filter((t) => t.status === column.id);

    if (filter) {
      result = result.filter((t) => t.tag === filter);
    }

    if (sort === "newest") {
      result = [...result].sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    if (sort === "oldest") {
      result = [...result].sort((a, b) => new Date(a.date) - new Date(b.date));
    }

    if (state.search) {
      result = result.filter((t) =>
        t.title.toLowerCase().includes(state.search)
      );
    }

    return result;
  }, [state.tasks, state.search, column.id, filter, sort]);

  const tags = [...new Set(tasks.map((t) => t.tag))];

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <header className="flex items-center mb-4">
        <h2 className="font-semibold">{column.label}</h2>
        <span className="ml-2 text-sm">{tasks.length}</span>

        <div className="ml-auto flex gap-2">
          <Filter tags={tags} value={filter} onChange={setFilter} />
          <Sort value={sort} onChange={setSort} />
        </div>
      </header>

      <div className="space-y-3 overflow-y-auto">
        {tasks.map((task) => (
          <Card key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default TaskCol;
