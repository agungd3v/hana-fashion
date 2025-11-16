import React from "react";
import { BiSolidChevronLeft, BiSolidChevronRight, BiSearch, BiPlus } from "react-icons/bi";

export default function Requisitions() {
  const data = [
    {
      pr_no: 'PR-00231',
      requester: 'R&D',
      departemen: 'R&D',
      item: 'Fabric Cotton 40s - Blue',
      qty: 500,
      due_date: '29/11/2025',
      status_code: 1,
      status: 'Pending'
    },
    {
      pr_no: 'PR-00131',
      requester: 'Produksi',
      departemen: 'Produksi',
      item: 'Zipper YKK #3 - Silver',
      qty: 1200,
      due_date: '29/11/2025',
      status_code: 3,
      status: 'Approved'
    },
    {
      pr_no: 'PR-00531',
      requester: 'Gudang',
      departemen: 'Gudang',
      item: 'Polybag 30x40',
      qty: 2000,
      due_date: '18/11/2025',
      status_code: 2,
      status: 'Draft'
    },
  ];

  return (
    <React.Fragment>
      <div className="bg-white shadow rounded-lg mb-4">
        <div className="flex items-center p-5 gap-4">
          <div className="flex-1">
            <div className="border border-gray-300 gap-3 px-3 flex items-center rounded-lg">
              <BiSearch size={20} className="text-gray-400" />
              <input
                type="text"
                className="w-full outline-none py-3"
                placeholder="Cari PO / Vendor / Item..."
                autoComplete="off"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="py-3 px-4 border bg-primary01 text-primary border-primary font-bold rounded-lg">Period: Q4 2025</div>
            <button
              type="button"
              className="flex items-center border border-primary bg-primary text-white py-3 px-4 rounded-lg cursor-pointer"
            >
              <BiPlus size={20} />
              <span>Create PR</span>
            </button>
          </div>
        </div>
      </div>
      <div className="bg-white shadow rounded-lg">
        <div className="flex items-end p-5">
          <div className="flex-1 text-xl font-bold">Requestions (PR)</div>
          <div className="border border-gray-200 text-sm px-2 py-1 rounded-lg">
            <span className="text-info">Draft</span> / <span className="text-warning">Pending</span> / <span className="text-success">Approved</span>
          </div>
        </div>
        <table className="table-custom2">
          <thead>
            <tr>
              <th>PR No</th>
              <th className="text-left">Requester</th>
              <th className="text-left">Departemen</th>
              <th className="text-left">Item</th>
              <th>Qty</th>
              <th>Due Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((a: any, b: number) => {
              return (
                <tr key={b}>
                  <th>{a.pr_no}</th>
                  <td>{a.requester}</td>
                  <td>{a.departemen}</td>
                  <td>{a.item}</td>
                  <td className="text-center">{a.qty}</td>
                  <td className="text-center">{a.due_date}</td>
                  <td className="text-center">
                    {a.status_code === 1 && (
                      <div className="bg-warning text-sm inline-block px-3 py-1 rounded-md text-white">
                        {a.status}
                      </div>
                    )}
                    {a.status_code === 3 && (
                      <div className="bg-success text-sm inline-block px-3 py-1 rounded-md text-white">
                        {a.status}
                      </div>
                    )}
                    {a.status_code === 2 && (
                      <div className="bg-info text-sm inline-block px-3 py-1 rounded-md text-white">
                        {a.status}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="flex items-center py-4 px-5">
          <div className="flex-1 text-sm">
            Showing 1 to 3 of 57 entries
          </div>
          <div>
            <div className="flex items-center gap-0.5">
              <button
                className="outline-none cursor-pointer text-sm min-w-7 h-7 rounded flex items-center justify-center border border-primary bg-primary01 text-primary"
              >
                <BiSolidChevronLeft />
              </button>
              {Array.from({length: 5}, (a, b) => {
                return (
                  <button
                    key={b}
                    className="outline-none cursor-pointer text-sm min-w-7 h-7 rounded flex items-center justify-center border border-gray-300 bg-white"
                  >
                    {b + 1}
                  </button>
                );
              })}
              <button
                className="outline-none cursor-pointer text-sm min-w-7 h-7 rounded flex items-center justify-center border border-primary bg-primary01 text-primary"
              >
                <BiSolidChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}