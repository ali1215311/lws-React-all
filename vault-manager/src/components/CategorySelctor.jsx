const CategorySelctor = ({ onChange, name, value, error }) => {
  return (
    <>
      <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          Category
        </span>
        <select
          onChange={(e) => onChange(e)}
          name={name}
          value={value}
          className="w-full bg-transparent text-base text-white outline-none"
        >
          <option className="bg-neutral-900 text-white" value={""}>
            Select category
          </option>
          <option className="bg-neutral-900 text-white" value={"Social"}>
            Social
          </option>
          <option className="bg-neutral-900 text-white" value={"Video"}>
            Video
          </option>
          <option className="bg-neutral-900 text-white" value={"Design"}>
            Design
          </option>
          <option className="bg-neutral-900 text-white" value={"Streaming"}>
            Streaming
          </option>
          <option className="bg-neutral-900 text-white" value={"Productivity"}>
            Productivity
          </option>
          <option className="bg-neutral-900 text-white" value={"Entertainment"}>
            Entertainment
          </option>
          <option className="bg-neutral-900 text-white" value={"Shopping"}>
            Shopping
          </option>
          <option className="bg-neutral-900 text-white" value={"Music"}>
            Music
          </option>
        </select>
        {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        <span className="text-xs text-neutral-500">
          Helps you filter quicker later.
        </span>
      </label>
    </>
  );
};
export default CategorySelctor;
