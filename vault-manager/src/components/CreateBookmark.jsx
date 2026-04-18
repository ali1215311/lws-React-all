import CategorySelctor from "./CategorySelctor";
import ColorPicker from "./ColorPicker";
import TextInput from "./TextInput";

const CreateBookmark = ({
  bookmark,
  onChange,
  onSubmit,
  onClear,
  inputErrors,
}) => {
  return (
    <>
      <div className="max-w-7xl mx-auto mt-8 px-4">
        <form
          onSubmit={(e) => onSubmit(e)}
          className="mb-10 rounded-2xl border border-neutral-800 bg-linear-to-br from-neutral-900/70 to-neutral-800/40 p-8 shadow-2xl shadow-black/40 backdrop-blur"
        >
          <div className="mb-8 flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              New bookmark
            </p>
            <h2 className="text-2xl font-semibold">
              Store website credentials safely
            </h2>
            <p className="text-sm text-neutral-400">
              Fill the details below. Your brand color helps us render a
              matching favicon.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <TextInput
                title={"Website URL"}
                type={"text"}
                onChange={onChange}
                name={"url"}
                value={bookmark.url}
                placeholder={"https://example.com"}
                error={inputErrors.url}
                hint={"Include https:// for best results."}
              />
              {/* Color picker */}
              <ColorPicker
                onChange={onChange}
                name={"color"}
                value={bookmark.color}
              />
              {/* Select Category */}
              <CategorySelctor
                onChange={onChange}
                name={"category"}
                value={bookmark.category}
                error={inputErrors.category}
              />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <TextInput
                title={"Username"}
                type={"text"}
                onChange={onChange}
                name={"username"}
                value={bookmark.username}
                error={inputErrors.username}
                placeholder={"Enter username"}
                hint={"Use workspace or personal handle."}
              />

              <TextInput
                title={"Password"}
                type={"password"}
                onChange={onChange}
                name={"password"}
                value={bookmark.password}
                placeholder={"Enter password"}
                error={inputErrors.password}
                hint={"Choose at least 6 characters."}
              />
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="text-xs text-neutral-500">
              By submitting you confirm the entry is safe to store.
            </div>
            <div className="flex flex-1 justify-end gap-3">
              <button
                type="reset"
                onClick={onClear}
                className="w-full rounded-full border border-neutral-700 px-6 py-3 text-sm font-semibold text-neutral-200 transition hover:border-neutral-500 hover:text-white md:w-auto"
              >
                Clear
              </button>
              <button
                type="submit"
                className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 md:w-auto"
              >
                Add Bookmark
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};
export default CreateBookmark;
