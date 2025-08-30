import type { Platform } from "@/hooks/useGame";
import usePlatform from "@/hooks/usePlatform";
import { Button, HStack, Menu, Portal, Text } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";

interface Props {
  onSelctedPlatform: (platform: Platform) => void;
  selectedPlatform: Platform | null;
}

const PlatformSelctor = ({ onSelctedPlatform, selectedPlatform }: Props) => {
  const { data, error } = usePlatform();
  if (error) return null;
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button size="md" backgroundColor="gray.400">
          <HStack>
            <Text>{selectedPlatform?.name || "Platform"}</Text>
            <BsChevronDown />
          </HStack>
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            {data.map((platform) => (
              <Menu.Item
                value="new-txt"
                key={platform.id}
                onClick={() => onSelctedPlatform(platform)}
                style={{ cursor: "pointer" }}
              >
                {platform.name}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};

export default PlatformSelctor;
