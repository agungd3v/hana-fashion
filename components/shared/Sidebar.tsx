"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import getMenus from "@/utils/menus";
import DynamicIcon from "./DynamicIcon";
import { BiSolidChevronRight } from "react-icons/bi";
import { useSidebarStore } from "@/store/sidebar.state";

export default function Sidebar() {
  const [activePath, setActivePath] = useState<string>('');
  const [subOpen, setSubOpen] = useState<string | null>(null);
  const path = usePathname();

  const {expand, toggleExpand} = useSidebarStore();

  useEffect(() => {
    setActivePath(path);

    const activeMenu = getMenus().find(menu => 
      menu.sub?.some(sub => (menu.path + sub.path) === path)
    );

    if (activeMenu) {
      setSubOpen(activeMenu.path);
    } else {
      setSubOpen(null);
    }
  }, [path]);

  const toggleMenu = (menuPath: string) => {
    setSubOpen(subOpen === menuPath ? null : menuPath);
  };

  return (
    <div className={`drawer drawer-open`}>
      <input
        id="sidebar"
        type="checkbox"
        className="drawer-toggle"
        checked={expand}
        onChange={(e) => toggleExpand(e.target.checked)}
      />
      <div className="drawer-side is-drawer-close:overflow-visible">
        <label htmlFor="sidebar" className="drawer-overlay"></label>
        <div className="flex min-h-full flex-col items-start bg-gray p-5">
          <ul className="menu grow bg-white shadow rounded-lg p-5 space-y-1.5 transition-all is-drawer-close:w-22 is-drawer-open:w-56">
            {getMenus().map((menu) => {
              if (!menu.sub) {
                return (
                  <li className="rounded-lg" key={menu.path}>
                    <Link href={menu.path} className={`text-base h-12 rounded-lg flex items-center is-drawer-close:w-11.5 ${activePath === menu.path ? 'bg-primary text-white' : ''}`}>
                      <DynamicIcon icon={menu.icon} size={22} />
                      <span className="mt-0.5 is-drawer-close:hidden">{menu.label}</span>
                    </Link>
                  </li>
                );
              }
              return (
                <li className="rounded-lg" key={menu.path}>
                  <button
                    onClick={() => toggleMenu(menu.path)}
                    className={`text-base h-12 rounded-lg flex items-center w-full is-drawer-close:w-11.5 ${subOpen === menu.path ? 'bg-primary text-white' : ''}`}
                  >
                    <DynamicIcon icon={menu.icon} size={22} />
                    <span className="mt-0.5 is-drawer-close:hidden">{menu.label}</span>
                    <span className={`ml-auto is-drawer-close:hidden ${subOpen === menu.path ? 'rotate-90' : 'rotate-0'}`}>
                      <BiSolidChevronRight />
                    </span>
                  </button>
                  <ul className={`overflow-hidden ml-0 pl-0 py-2 transition-[max-height] duration-300 is-drawer-close:max-h-0 ${subOpen === menu.path ? 'max-h-96' : 'max-h-0'}`}>
                    {menu.sub.map((sub) => (
                      <li key={sub.path}>
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <Link href={menu.path + sub.path} className={`${activePath === menu.path + sub.path ? 'text-primary font-semibold' : ''}`}>
                            {sub.label}
                          </Link>
                        </div>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
