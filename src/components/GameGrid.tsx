import useGame from "@/hooks/useGame";
import { SimpleGrid, Text } from "@chakra-ui/react";
import GameCard from "./GameCard";
import GameCardSceliton from "./GameCardSceliton";
import GameCardContainer from "./GameCardContainer";
import type { GameQuery } from "@/App";

interface Props {
  gameQuery: GameQuery | null;
}

const GameGrid = ({ gameQuery }: Props) => {
  const { data, error, isLoading } = useGame(gameQuery);
  const skeleton = [1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <>
      {error && <Text color="red.500">Error fetching games: {error}</Text>}
      <SimpleGrid
        columns={{ sm: 1, md: 2, lg: 3, xl: 4 }}
        spaceX={3}
        spaceY={2}
        padding={"15px"}
      >
        {isLoading &&
          skeleton.map((sklItem) => (
            <GameCardContainer key={sklItem}>
              <GameCardSceliton />
            </GameCardContainer>
          ))}
        {data.length === 0 && (
          <Text color="gray.500" textAlign="center">
            No games found for the selected filters.
          </Text>
        )}
        {data.map((game) => (
          <GameCardContainer key={game.id}>
            <GameCard game={game} />
          </GameCardContainer>
        ))}
      </SimpleGrid>
    </>
  );
};

export default GameGrid;
