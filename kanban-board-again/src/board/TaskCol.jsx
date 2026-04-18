import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import Card from "./cards/Card";
import Filter from "./Filter";
import Sort from "./Sort";

const TaskCol = ({ column }) => {
  const [option, setOption] = useState(null);
  const [sortOpt, setSortOption] = useState(null);
  const [filterTag, setFilterTag] = useState(null);
  const { taskList, searchText } = useContext(TaskContext);

  let tasks = taskList.filter((task) => task.status === column.id);
  const tags = [...new Set(tasks.map((task) => task.tag))];

  const handleSort = (e, opt, closeSort) => {
    e.stopPropagation();
    setSortOption(opt);
    setOption("sort");
    closeSort();
  };

  const handleFilter = (e, tag, closeFilter) => {
    e.stopPropagation();
    setFilterTag(tag);
    setOption("filter");
    closeFilter();
  };

  const handleClear = (e, closeMenu) => {
    e.stopPropagation();
    setOption("clear");
    closeMenu();
  };

  if (filterTag || sortOpt) {
    switch (option) {
      case "sort":
        tasks = [...tasks].sort((a, b) => {
          if (sortOpt === "newest") return new Date(b.date) - new Date(a.date);
          if (sortOpt === "oldest") return new Date(a.date) - new Date(b.date);
        });
        break;
      case "filter":
        tasks = [...tasks].filter((task) => task.tag === filterTag);
        break;

      default:
        tasks = [...tasks];
        break;
    }
  }

  if (searchText !== "") {
    tasks = [...tasks].filter((t) =>
      t.title.toLowerCase().includes(searchText)
    );
  }

  return (
    <>
      <div className="flex-1 flex flex-col min-w-0 w-full">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-gray-900">
              {column.label}
            </h2>
            <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
              {tasks.length}
            </span>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Filter tags={tags} onFilter={handleFilter} onClear={handleClear} />

            <Sort onSort={handleSort} onClear={handleClear} />
          </div>
        </div>

        <div className="space-y-4 flex-1 overflow-visible lg:overflow-y-auto">
          {tasks.length > 0 ? (
            tasks.map((task) => <Card key={task.id} task={task} />)
          ) : searchText !== "" ? (
            <p className="text-center text-2xl font-semibold">No task found!</p>
          ) : (
            <p className="text-center text-2xl font-semibold">
              No task {column.label}
            </p>
          )}
        </div>
      </div>
    </>
  );
};
export default TaskCol;
