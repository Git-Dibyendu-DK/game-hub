import { Button } from "@chakra-ui/react";
import { useColorMode } from "@/components/ui/color-mode";
import { IoMoonSharp } from "react-icons/io5";
import { MdOutlineWbSunny } from "react-icons/md";

const ColorModeSwitch = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    // <HStack>
    //   <Switch.Root
    //     colorPalette={"teal"}
    //     onChange={toggleColorMode}
    //     checked={colorMode === "dark"}
    //     defaultChecked={colorMode === "light"}
    //   >
    //     <Switch.HiddenInput />
    //     <Switch.Control />
    //     <Switch.Label whiteSpace="nowrap">Dark Mode</Switch.Label>
    //   </Switch.Root>
    // </HStack>
    <Button
      onClick={toggleColorMode}
      defaultChecked={colorMode === "light"}
      variant="plain"
      _focusVisible={{ boxShadow: "none" }}
    >
      {colorMode === "dark" ? <IoMoonSharp /> : <MdOutlineWbSunny />}
    </Button>
  );
};

export default ColorModeSwitch;
