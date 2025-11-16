interface SubMenus {
  label: string;
  path: string;
}

interface Menus {
  label: string;
  icon: string;
  path: string;
  sub?: SubMenus[]
}

interface Sidebar {
  expand: boolean;
  toggleExpand: (v: boolean) => void;
}