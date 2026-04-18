import { useCallback, useEffect, useState } from "react";

const BASE_URL = "http://localhost:9000";

export const useFetch = (endpoint, setData) => {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}${endpoint}`);

      let result;
      try {
        result = await response.json();
      } catch {
        result = null;
      }

      if (!response.ok || !result.success)
        throw new Error(result.error?.message || "Fetch failed");

      setData(result.data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [endpoint, setData]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    error,
    loading,
    refetch: fetchData,
  };
};
