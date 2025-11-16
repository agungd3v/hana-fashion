"use client";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function DeliveryStatus() {
  const labels = ["September", "October", "November"];
  const [delivered, setDelivered] = useState<number[]>([0, 0, 0]);
  const [onProgress, setOnProgress] = useState<number[]>([0, 0, 0]);

  const data = {
    labels,
    datasets: [
      {
        label: "Delivered",
        data: delivered,
        backgroundColor: "#DC222C",
        borderRadius: 8,
        barThickness: 35,
        categoryPercentage: 1,
        barPercentage: 0.5 
      },
      {
        label: "On Progress",
        data: onProgress,
        backgroundColor: "rgba(220, 34, 44, 0.3)",
        borderRadius: 8,
        barThickness: 35,
        categoryPercentage: 1,
        barPercentage: 1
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
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        border: {
          display: false,
        },
        offset: true
      },
      y: {
        grid: {
          display: false
        },
        ticks: {
          display: false
        },
        border: {
          display: false
        },
        beginAtZero: true
      }
    }
  }

  useEffect(() => {
    setDelivered([540, 610, 720]);
    setOnProgress([300, 450, 380]);
  }, []);

  return (
    <div className="bg-white p-5 shadow rounded-lg">
      <div className="w-full h-96">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
