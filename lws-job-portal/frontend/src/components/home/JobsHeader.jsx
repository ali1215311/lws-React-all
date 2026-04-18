import optionsData from "../../utils/dropdownData";
import DropDown from "../DropDown";

const JobsHeader = ({ totalJobs, onSort }) => {
  const { sortOptions } = optionsData;
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Available Jobs</h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Showing {totalJobs} results
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground text-sm">Sort by:</span>
          <DropDown options={sortOptions} onSort={onSort} />
        </div>
      </div>
    </>
  );
};
export default JobsHeader;
