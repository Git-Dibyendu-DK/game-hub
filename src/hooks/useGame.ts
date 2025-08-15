import apiClient from "@/Services/api-client";
import { CanceledError } from "axios";
import { useEffect, useState } from "react";

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

export interface Game {
  id: number;
  name: string;
  background_image: string;
  parent_platforms: { platform: Platform }[];
  metacritic: number;
}

interface GameResponse {
  count: number;
  results: Game[];
}

const useGame = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const fetchGames = async (controller: AbortController) => {
    try {
      setIsLoading(true);
      setError("");
      const response = await apiClient.get<GameResponse>("/games", {
        signal: controller.signal,
      });
      setGames(response.data.results);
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

  return { games, error, isLoading };
};
export default useGame;
