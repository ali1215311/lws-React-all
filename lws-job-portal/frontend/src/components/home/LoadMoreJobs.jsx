import { ChevronDown } from "lucide-react";

const LoadMoreJobs = ({ onLoadMore, totalJobs, showing }) => {
  return (
    <>
      <div className="mt-12 flex flex-col items-center gap-4">
        <button className="btn btn-outline" onClick={onLoadMore}>
          Load More Jobs
          <ChevronDown className="ml-2 h-4 w-4" />
        </button>
        <p className="text-muted-foreground text-sm">
          Showing {showing} of {totalJobs} jobs
        </p>
      </div>
    </>
  );
};
export default LoadMoreJobs;
