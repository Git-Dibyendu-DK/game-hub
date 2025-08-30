import type { Game } from "@/hooks/useGame";
import { Box, Card, Heading, HStack, Image, Text } from "@chakra-ui/react";
import PlatformIconList from "./PlatformIconList";
import CriticScore from "./CriticScore";
import getCroppedImageUrl from "@/Services/image-url";
import { useState } from "react";
import { useColorMode } from "./ui/color-mode";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  const [showDetails, setShowDetails] = useState(false);
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Card.Root
      position="relative"
      overflow="visible" // allow hover panel to spill over this card
      onMouseEnter={() => setShowDetails(true)}
      onMouseLeave={() => setShowDetails(false)}
      variant="subtle"
      borderBottomRadius={showDetails ? 0 : ""}
    >
      <Image
        height="200px"
        src={getCroppedImageUrl(game.background_image)}
        borderTopRadius={7}
      />

      <Card.Body>
        <HStack justifyContent="space-between" marginBottom={3}>
          <PlatformIconList
            platforms={game.parent_platforms.map((p) => p.platform)}
          />
          <CriticScore score={game.metacritic} />
        </HStack>
        <Heading>{game.name}</Heading>
      </Card.Body>

      {/* Conditionally rendered hover panel that overlaps below card */}
      {showDetails && (
        <Card.Footer
          flexDirection="column"
          justifyContent="space-between"
          position="absolute"
          left={0}
          right={0}
          top="100%" // starts just below the card
          p={3}
          // Remove top border radius to connect seamlessly
          bg="inherit" // matches the card look; adjust if needed
          zIndex={10}
          // Removed transform translateY to eliminate the gap
          transition="opacity 0.2s ease"
          opacity={2}
          borderBottomRadius={4}
        >
          <HStack justifyContent="space-between" width="100%" mb={2}>
            <Text lineClamp="1">Released Date:</Text>
            <Text lineClamp="1"> {game.released}</Text>
          </HStack>

          <HStack justifyContent="space-between" width="100%" mb={1}>
            <Text fontWeight="bold">Genres:</Text>
            <Box>
              <HStack wrap="wrap" justifyContent="flex-end">
                {game.genres.map((genre) => (
                  <Text
                    key={genre.id}
                    fontSize="sm"
                    color={colorMode == "dark" ? "gray.500" : "gray.800"}
                    textDecoration="underline"
                    marginBottom={0}
                  >
                    {genre.name},
                  </Text>
                ))}
              </HStack>
            </Box>
          </HStack>
        </Card.Footer>
      )}
    </Card.Root>
  );
};

export default GameCard;
