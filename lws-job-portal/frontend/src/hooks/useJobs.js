// useJobs.js
import { useCallback, useEffect, useState } from "react";
import { apiBase } from "../api";

const initialOptions = {
  type: "",
  experienceLevel: "",
  maxSalary: "",
  minSalary: "",
  skills: "",
};

export const useJobs = () => {
  const [jobsList, setJobsList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalJobs, setTotalJobs] = useState(null);
  const [sortOption, setSortOption] = useState("recent");
  const [filterOptions, setFilterOptions] = useState(initialOptions);

  const fetchJobs = useCallback(
    async (page, isInitial = false) => {
      try {
        setLoading(true);

        const paramsObj = {
          page,
          sort: sortOption,
          ...filterOptions,
        };

        Object.keys(paramsObj).forEach(
          (key) => !paramsObj[key] && delete paramsObj[key],
        );

        const params = new URLSearchParams(paramsObj);
        const res = await apiBase.get(`/jobs?${params}`);

        const newData = res.data?.data || [];
        const total = res.data?.totalPages || 1;

        setJobsList((prev) => (isInitial ? newData : [...prev, ...newData]));
        setTotalPage(total);
        setTotalJobs(res.data.count);
      } catch (error) {
        console.error("Failed to load jobs: ", error);
      } finally {
        setLoading(false);
      }
    },
    [sortOption, filterOptions],
  );

  useEffect(() => {
    setCurrentPage(1);
    fetchJobs(1, true);
  }, [fetchJobs, sortOption, filterOptions]);

  const loadMore = () => {
    if (currentPage < totalPage && !loading) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      fetchJobs(nextPage);
    }
  };

  const updateSort = (option) => {
    setSortOption(option);
  };

  const updateFilter = (type, checked, value) => {
    setFilterOptions((prev) => {
      if (type === "salary") {
        return {
          ...prev,
          minSalary: value.minSalary,
          maxSalary: value.maxSalary,
        };
      }

      const current = prev[type];

      if (checked) {
        const updated = current ? `${current},${value}` : value;
        return { ...prev, [type]: updated };
      } else {
        const updated = current
          .split(",")
          .filter((v) => v !== value)
          .join(",");
        return { ...prev, [type]: updated };
      }
    });
  };

  const clearFilters = () => {
    setFilterOptions(initialOptions);
  };

  return {
    jobsList,
    loading,
    totalJobs,
    totalPage,
    currentPage,
    showing: jobsList.length,
    loadMore,
    updateSort,
    updateFilter,
    clearFilters,
  };
};
