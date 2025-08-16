import { Input, InputGroup } from "@chakra-ui/react";
import { LuSearch } from "react-icons/lu";

const SearchGames = () => {
  return (
    <InputGroup flex="1" startElement={<LuSearch />}>
      <Input placeholder="Search Games..." borderRadius={20} />
    </InputGroup>
  );
};

export default SearchGames;
