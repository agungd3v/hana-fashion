import { create } from "zustand";

export const useSidebarStore = create<Sidebar>((set) => ({
  expand: true,
  toggleExpand: (v: boolean) => set({expand: v})
}));