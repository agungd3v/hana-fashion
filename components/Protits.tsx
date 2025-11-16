"use client";

import { BiTrendingUp } from "react-icons/bi";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import { parseRupiah } from "@/utils/functions";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip);

export default function Profits() {
  const data = [10, 20, 14, 30, 22, 40, 32];

  const chartData = {
    labels: data.map((_, i) => i),
    datasets: [
      {
        data,
        borderColor: "#DC222C",
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 0,
      }
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        enabled: false
      }
    },
    scales: {
      x: {
        display: false,
      },
      y: {
        display: false,
      },
    },
  }

  return (
    <div className="bg-white p-5 shadow rounded-lg">
      <div className="flex">
        <div className="flex-1">
          <div className="flex items-center gap-1 text-primary font-bold">Profits</div>
          <div className="text-2xl font-bold">{parseRupiah({amount: 86000000, prefix: true})}</div>
          <div className="mt-1 text-gray-500">From last month</div>
        </div>
        <div className="flex flex-col gap-2 justify-center items-center">
          <div className="w-24 h-12">
            <Line data={chartData} options={chartOptions} />
          </div>
          <div className="flex justify-center">
            <div className="flex items-center gap-1 bg-primary02 text-primary px-3 rounded-full py-1">
              <BiTrendingUp size={15} />
              <span className="text-xs font-bold">25%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}