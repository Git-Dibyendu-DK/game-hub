import apiClient from "@/Services/api-client";
import { CanceledError } from "axios";
import { useEffect, useState } from "react";

interface Response<T> {
  count: number;
  results: T[];
}

const useData = <T>(endpoint: string) => {
  const [data, setData] = useState<T[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const fetchGames = async (controller: AbortController) => {
    try {
      setIsLoading(true);
      setError("");
      const response = await apiClient.get<Response<T>>(endpoint, {
        signal: controller.signal,
      });
      setData(response.data.results);
      setIsLoading(false);
    } catch (err) {
      if (err instanceof CanceledError) return; // Ignore cancellation errors
      setError(err instanceof Error ? err.message : "Unknown error");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchGames(controller);
    return () => controller.abort();
  }, []);

  return { data, error, isLoading };
};
export default useData;
