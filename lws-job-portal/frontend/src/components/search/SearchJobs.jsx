import optionsData from "../../utils/dropdownData";
import FilterDropDown from "../FilterDropDown";
import SearchBar from "./SearchBar";

const SearchJobs = ({ onFilter, onClear }) => {
  const { filterOptions } = optionsData;
  return (
    <>
      <section className="mb-8">
        <div className="card p-6">
          <div className="space-y-4">
            {/* <!-- Search Bar --> */}
            <SearchBar />

            {/* <!-- Filters --> */}
            <div className="border-border flex flex-wrap items-center gap-2 border-t pt-2">
              <span className="text-muted-foreground mr-2 text-sm font-medium">
                Filters:
              </span>

              {filterOptions.map((item) => (
                <FilterDropDown
                  key={item.title}
                  dropDown={item}
                  onFilter={onFilter}
                />
              ))}

              <button
                className="btn btn-ghost text-muted-foreground hover:text-foreground h-8 px-3 text-xs"
                onClick={onClear}
              >
                Clear All
              </button>
            </div>
            {/* <div>
              {filteredItems.map((item) => (
                <button
                  key={item}
                  className="btn btn-ghost inline-flex flex-row items-center justify-center gap-2 text-xs"
                >
                  {item}
                  <span>
                    <X className="text-shadow-secondary h-4 w-4" />
                  </span>
                </button>
              ))}
            </div> */}
          </div>
        </div>
      </section>
    </>
  );
};
export default SearchJobs;
