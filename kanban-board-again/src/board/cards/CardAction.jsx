import { columns } from "../../data/taskData";

const CardAction = ({ status, onMove, onDelete, onEdit }) => {
  return (
    <>
      <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg text-sm text-gray-700 py-2 z-40">
        <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Move to
        </p>
        {columns.map((stat) => {
          if (stat.id !== status) {
            return (
              <button
                type="button"
                key={stat.id}
                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                onClick={(e) => onMove(e, stat.id)}
              >
                {stat.label}
              </button>
            );
          }
        })}
        <div className="border-t border-gray-100 mt-2 pt-2 space-y-1">
          <button
            type="button"
            className="w-full text-left px-4 py-2 hover:bg-gray-50"
            onClick={onEdit}
          >
            Edit Card
          </button>
          <button
            type="button"
            className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
            onClick={onDelete}
          >
            Delete Card
          </button>
        </div>
      </div>
    </>
  );
};
export default CardAction;
