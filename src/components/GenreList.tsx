import useGenre from "@/hooks/useGenre";
import { HStack, Image, List, Spinner, Text } from "@chakra-ui/react";

const GenreList = () => {
  const { data, isLoading, error } = useGenre();

  {
    if (isLoading) return <Spinner />;
    if (error) return null;
  }

  return (
    <List.Root unstyled={true}>
      {data.map((g) => (
        <List.Item key={g.id} paddingY="5px">
          <HStack>
            <Image boxSize="32px" borderRadius={8} src={g.image_background} />
            <Text>{g.name}</Text>
          </HStack>
        </List.Item>
      ))}
    </List.Root>
  );
};

export default GenreList;
