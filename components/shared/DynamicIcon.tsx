import { IconType } from "react-icons";

import * as BiIcons from "react-icons/bi";
// import * as MdIcons from "react-icons/md";
// import * as AiIcons from "react-icons/ai";
// import * as FiIcons from "react-icons/fi";
// import * as IoIcons from "react-icons/io5";

const libraries: Record<string, Record<string, IconType>> = {
  bi: BiIcons,
  // md: MdIcons,
  // ai: AiIcons,
  // fi: FiIcons,
  // io5: IoIcons,
};

type Props = {
  icon: string;
  size?: number;
  className?: string;
}

export default function DynamicIcon({ icon, size = 20, className }: Props) {
  const [prefix, name] = icon.split(":");

  const pack = libraries[prefix];
  if (!pack) return null;

  const Comp = pack[name];
  if (!Comp) return null;

  return <Comp size={size} className={className} />;
}
