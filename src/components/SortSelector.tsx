import { Button, HStack, Menu, Portal, Text } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";

interface Props {
  onSelectSortOrder: (sortOrder: SortOrder) => void;
  selectedSortOrder?: string;
}
export interface SortOrder {
  value: string;
  label: string;
}

const SortSelector = ({ onSelectSortOrder, selectedSortOrder }: Props) => {
  const sortOrders = [
    { value: "-added", label: "Date Added" },
    { value: "-name", label: "name" },
    { value: "-released", label: "Release date" },
    { value: "-metacritic", label: "Popularity" },
    { value: "-rating", label: "Average rating" },
  ];
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button size="md" backgroundColor="gray.400">
          <HStack>
            <Text>Order by: {selectedSortOrder || "Relevance"}</Text>
            <BsChevronDown />
          </HStack>
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            {sortOrders.map((order) => (
              <Menu.Item
                value={order.value}
                key={order.value}
                onClick={() => onSelectSortOrder(order)}
                style={{ cursor: "pointer" }}
              >
                {order.label}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};

export default SortSelector;
