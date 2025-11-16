"use client";

import { BiBox, BiRightTopArrowCircle } from "react-icons/bi";

export default function TodayStatus() {
  const data = [
    {
      'count': 32,
      'label': 'Canceled',
      'percentage_type': 'up',
      'percentage': 13
    },
    {
      'count': 176,
      'label': 'Delivered',
      'percentage_type': 'down',
      'percentage': 7
    },
    {
      'count': 384,
      'label': 'Orders',
      'percentage_type': 'up',
      'percentage': 25
    },
    {
      'count': 42,
      'label': 'Pending',
      'percentage_type': 'up',
      'percentage': 2
    },
    {
      'count': 42,
      'label': 'Invoice',
      'percentage_type': 'up',
      'percentage': 34
    },
    {
      'count': 18,
      'label': 'Refunded',
      'percentage_type': 'down',
      'percentage': 8
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {data.map((d: any, i: number) => {
        return (
          <div className="flex flex-col gap-3 bg-white shadow rounded-lg p-5" key={i}>
            <div className="flex items-center gap-4">
              <div className="w-11 h-11">
                <div className="bg-primary text-white w-11 h-11 rounded-full flex items-center justify-center">
                  <BiBox size={22} />
                </div>
              </div>
              <div className="flex items-center text-sm gap-1 text-primary">
                <div className={d.percentage_type === 'down' ? 'rotate-90' : ''}>
                  <BiRightTopArrowCircle />
                </div>
                <span>{d.percentage_type === 'up' ? '+' : ''}{d.percentage}%</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="text-3xl font-bold">{ d.count }</div>
              <div className="text-gray-500">{ d.label }</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}