"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";
import { useEffect, useState } from "react";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function SalesChart() {
  function getLast30DaysLabels() {
    const labels = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);

      labels.push(
        d.toLocaleDateString("en-US", {
          day: "2-digit",
          month: "short",
        })
      );
    }
    return labels;
  }

  const labels = getLast30DaysLabels();
  const [dataSales, setDataSales] = useState<number[]>(Array.from({length: 30}, () => 0));
  const [dataInBound, setDataInBound] = useState<number[]>(Array.from({length: 30}, () => 0));

  const suggestedMax = Math.max(...dataSales) * 1.2;

  const chartData = {
    labels,
    datasets: [
      {
        label: "SALES",
        data: dataSales,
        borderColor: "#dc2626",
        backgroundColor: "#fff",
        pointBackgroundColor: "#dc2626", 
        pointBorderColor: "#ffffff",
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 4
      },
      {
        label: "IN-BOUND",
        data: dataInBound,
        borderColor: "#2563EB",
        backgroundColor: "#fff",
        pointBackgroundColor: "#2563EB", 
        pointBorderColor: "#ffffff",
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 4
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          usePointStyle: true,
          pointStyle: "circle"
        }
      },
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        suggestedMax: suggestedMax,
        ticks: {
          maxTicksLimit: 20
        },
        grid: {
          display: true
        }
      }
    }
  }

  useEffect(() => {
    setDataSales([120, 180, 260, 350, 450, 550, 630, 690, 730, 750, 730, 690, 620, 540, 450, 360, 280, 220, 180, 160, 190, 260, 360, 480, 610, 730, 820, 880, 920, 940]);
    setDataInBound(Array.from({length: 30}, () => 550));
  }, []);

  return (
    <div className="bg-white p-5 shadow rounded-lg">
      <div className="w-full h-96">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}
