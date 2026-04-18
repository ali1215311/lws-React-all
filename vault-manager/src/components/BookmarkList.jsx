import BookmarkCard from "./BookmarkCard";
import SortBookmarks from "./SortBookmarks";

const BookmarkList = ({ bookmarkList, onSearch, onSort }) => {
  return (
    <>
      <main className="p-8">
        <div className="max-w-7xl mx-auto space-y-10 px-4">
          {/* <!-- Search, Sort, and Filter Buttons --> */}
          <section className="rounded-3xl border border-neutral-800 bg-linear-to-br from-neutral-900/80 to-neutral-900/40 p-6 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              {/* <!-- Search Bar --> */}
              <label className="relative flex-1">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    ></path>
                  </svg>
                </span>
                <input
                  type="text"
                  placeholder="Search saved credentials"
                  onChange={(e) => onSearch(e)}
                  className="w-full rounded-2xl border border-neutral-800 bg-neutral-950/60 py-3 pl-11 pr-4 text-sm text-white placeholder:text-neutral-500 transition focus:border-blue-500 focus:bg-neutral-950 focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap gap-2">
                <SortBookmarks onSort={onSort} />
              </div>
            </div>
          </section>

          {/* <!-- Password Cards Grid --> */}
          {bookmarkList.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {bookmarkList.map((bookmark) => (
                <BookmarkCard key={bookmark.id} bookmark={bookmark} />
              ))}
            </div>
          ) : (
            <p className="text-2xl text-center font-semibold text-neutral-300">
              No bookmarks found!
            </p>
          )}
        </div>
      </main>
    </>
  );
};
export default BookmarkList;
