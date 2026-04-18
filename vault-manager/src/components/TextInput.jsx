const TextInput = ({
  title,
  type,
  placeholder,
  name,
  value,
  hint,
  onChange,
  error,
}) => {
  return (
    <>
      <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          {title}
        </span>
        <input
          type={type}
          placeholder={placeholder}
          name={name}
          value={value}
          onChange={(e) => onChange(e)}
          className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
        />
        {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        <span className="text-xs text-neutral-500">{hint}</span>
      </label>
    </>
  );
};
export default TextInput;
