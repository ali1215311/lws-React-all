import { useJobs } from "../../hooks/useJobs";
import SearchJobs from "../search/SearchJobs";
import JobLoadingSkeleton from "./JobLoadingSkeleton";
import JobsHeader from "./JobsHeader";
import JobsList from "./JobsList";
import LoadMoreJobs from "./LoadMoreJobs";

const Jobs = () => {
  const {
    jobsList,
    loading,
    totalJobs,
    totalPage,
    currentPage,
    showing,
    loadMore,
    updateSort,
    updateFilter,
    clearFilters,
  } = useJobs();

  const handleFilter = (event, dropDown, option) => {
    const checked = event.target.checked;
    const value = option.value;
    switch (dropDown.title) {
      case "Job Type":
        updateFilter("type", checked, value);
        break;
      case "Experience Level":
        updateFilter("experienceLevel", checked, value);
        break;
      case "Salary Range":
        updateFilter("salary", checked, value);
        break;
      case "Skills":
        updateFilter("skills", checked, value);
        break;
    }
  };

  return (
    <>
      <SearchJobs onFilter={handleFilter} onClear={clearFilters} />
      //Checking out git
      <JobsHeader totalJobs={totalJobs} onSort={updateSort} />
      <JobsList jobsList={jobsList} />
      {loading && <JobLoadingSkeleton />}
      {!loading && currentPage < totalPage && (
        <LoadMoreJobs
          onLoadMore={loadMore}
          totalJobs={totalJobs}
          showing={showing}
        />
      )}
    </>
  );
};
export default Jobs;
