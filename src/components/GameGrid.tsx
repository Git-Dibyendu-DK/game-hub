import useGame from "@/hooks/useGame";
import { SimpleGrid, Text } from "@chakra-ui/react";
import GameCard from "./GameCard";
import GameCardSceliton from "./GameCardSceliton";

const GameGrid = () => {
  const { games, error, isLoading } = useGame();
  const skeleton = [1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <>
      {error && <Text color="red.500">Error fetching games: {error}</Text>}
      <SimpleGrid
        columns={{ sm: 1, md: 2, lg: 3, xl: 4 }}
        gap={"40px"}
        padding={"15px"}
      >
        {isLoading &&
          skeleton.map((sklItem) => <GameCardSceliton key={sklItem} />)}
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </SimpleGrid>
    </>
  );
};

export default GameGrid;
