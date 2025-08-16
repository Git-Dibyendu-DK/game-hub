import useGenre, { type Genre } from "@/hooks/useGenre";
import {
  Button,
  Heading,
  HStack,
  Image,
  Link,
  List,
  Spinner,
} from "@chakra-ui/react";

interface Props {
  onSelectedGenre: (genre: Genre) => void;
  selectedGenre: Genre | null;
}

const GenreList = ({ onSelectedGenre, selectedGenre }: Props) => {
  const { data, isLoading, error } = useGenre();

  {
    if (isLoading) return <Spinner />;
    if (error) return null;
  }

  return (
    <>
      <Heading as="h2" fontSize="2xl" marginBottom={4}>
        Genres
      </Heading>
      <List.Root unstyled={true}>
        {data.map((genre) => (
          <List.Item key={genre.id} paddingY="5px">
            <HStack>
              <Image
                boxSize="32px"
                borderRadius={8}
                src={genre.image_background}
              />
              <Button
                whiteSpace="normal"
                textAlign="left"
                fontWeight={genre.id === selectedGenre?.id ? "bold" : "normal"}
                onClick={() => onSelectedGenre(genre)}
                asChild
                variant={"plain"}
              >
                <Link>{genre.name}</Link>
              </Button>
            </HStack>
          </List.Item>
        ))}
      </List.Root>
    </>
  );
};

export default GenreList;
