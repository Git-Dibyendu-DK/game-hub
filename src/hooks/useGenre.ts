import apiClient from "@/Services/api-client";
import { CanceledError } from "axios";
import { useEffect, useState } from "react";

interface Genre {
  id: number;
  name: string;
}

interface GenreResponse {
  count: number;
  results: Genre[];
}

const useGenre = () => {
  const [genre, setGenre] = useState<Genre[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const fetchGames = async (controller: AbortController) => {
    try {
      setIsLoading(true);
      setError("");
      const response = await apiClient.get<GenreResponse>("/genres", {
        signal: controller.signal,
      });
      setGenre(response.data.results);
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

  return { genre, error, isLoading };
};

export default useGenre;
