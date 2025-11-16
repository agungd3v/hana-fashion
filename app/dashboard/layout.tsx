import { BiExpandAlt, BiSolidDashboard } from "react-icons/bi";
import Image from "next/image";
import Sidebar from "@/components/shared/Sidebar";
import ToggleSidebarExpand from "@/components/shared/ToggleSidebarExpand";

export default function DashboardLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <div className="bg-gray drawer lg:drawer-open">
      <input id="sidebar" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        <nav className="navbar w-full bg-gray pl-0.5 pt-0 pr-5">
          <div className="flex items-center mt-5 p-3 bg-white w-full rounded-lg shadow">
            <ToggleSidebarExpand />
            <div className="flex items-center gap-3 px-4">
              <Image src={'/logo.webp'} width={35} height={35} alt="Logo" className="rounded" />
              <div className="text-lg text-primary">Hana Fashion</div>
            </div>
            <div className="flex-1"></div>
          </div>
        </nav>
        <div className="p-5 pl-0.5 overflow-x-auto">
          {children}
        </div>
      </div>
      <Sidebar />
    </div>
  );
}