import apiClient from "@/Services/api-client";
import { Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

interface Game {
  id: number;
  name: string;
}

interface GameResponse {
  count: number;
  results: Game[];
}

const GameGrid = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [error, setError] = useState("");
  const fetchGames = async () => {
    try {
      const response = await apiClient.get<GameResponse>("/games");
      setGames(response.data.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);
  console.log(games);
  return (
    <>
      {error && <Text color="red.500">Error fetching games: {error}</Text>}
      <ul>
        {games.map((game) => (
          <li key={game.id}>{game.name}</li>
        ))}
      </ul>
    </>
  );
};

export default GameGrid;
