import Costs from "@/components/Costs";
import DeliveryStatus from "@/components/DeliveryStatus";
import Invoices from "@/components/Invoices";
import Profits from "@/components/Protits";
import Revenue from "@/components/Revenue";
import SalesChart from "@/components/SalesChart";
import Shipments from "@/components/Shipments";
import TodayStatus from "@/components/TodayStatus";

export default function DashboardPage() {
  return (
    <div>
      <div className="grid grid-cols-4 gap-4">
        <div className="col-span-1">
          <Revenue />
        </div>
        <div className="col-span-1">
          <Costs />
        </div>
        <div className="col-span-1">
          <Profits />
        </div>
        <div className="col-span-1">
          <Shipments />
        </div>
        <div className="col-span-3">
          <SalesChart />
        </div>
        <div className="col-span-1">
          <DeliveryStatus />
        </div>
        <div className="col-span-1">
          <TodayStatus />
        </div>
        <div className="col-span-3">
          <Invoices />
        </div>
      </div>
    </div>
  );
}