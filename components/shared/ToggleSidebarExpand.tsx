"use client";

import { useSidebarStore } from "@/store/sidebar.state";
import { BiExpandAlt } from "react-icons/bi";

export default function ToggleSidebarExpand() {
  const {expand, toggleExpand} = useSidebarStore();

  return (
    <button
      onClick={() => toggleExpand(!expand)}
      className="w-10 h-10 rounded-lg flex items-center justify-center outline-none cursor-pointer hover:bg-gray-100"
    >
      <BiExpandAlt size={18} />
    </button>
  );
}