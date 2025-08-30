import type { Platform } from "@/hooks/useGame";
import { HStack, Icon } from "@chakra-ui/react";
import {
  FaWindows,
  FaLinux,
  FaApple,
  FaAndroid,
  FaPlaystation,
  FaXbox,
} from "react-icons/fa";

import { MdPhoneIphone } from "react-icons/md";
import { SiNintendo } from "react-icons/si";
import { BsGlobe } from "react-icons/bs";
import type { IconType } from "react-icons";

interface Props {
  platforms: Platform[];
}

const PlatformIconList = ({ platforms }: Props) => {
  const IconMap: { [key: string]: IconType } = {
    pc: FaWindows,
    linux: FaLinux,
    playstation: FaPlaystation,
    xbox: FaXbox,
    nintendo: SiNintendo,
    android: FaAndroid,
    ios: MdPhoneIphone,
    mac: FaApple,
    web: BsGlobe,
  };

  return (
    <HStack marginTop={1}>
      {platforms.map((platform) => {
        const iconMapComponent = IconMap[platform.slug];
        if (!iconMapComponent) {
          console.warn("Unknown platform slug:", platform.slug);
          return null; // ⛔️ Don’t render invalid icons
        }
        return (
          <Icon key={platform.id} as={iconMapComponent} color={"gray.500"} />
        );
      })}
    </HStack>
  );
};

export default PlatformIconList;
