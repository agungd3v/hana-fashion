import { parseRupiah } from "@/utils/functions";
import React from "react";
import { BiSolidChevronLeft, BiSolidChevronRight, BiSearch, BiPlus } from "react-icons/bi";

export default function PurchaseOrder() {
  const data = [
    {
      po_no: 'PO-01587',
      vendor: 'PT. Nusantara Textile',
      worth: 96000000,
      eta: '29/11/2025',
      status_code: 1,
      status: 'Pending'
    },
    {
      po_no: 'PO-01588',
      vendor: 'PT. Sinar Benang',
      worth: 14500000,
      eta: '29/11/2025',
      status_code: 2,
      status: 'Open'
    },
    {
      po_no: 'PO-01563',
      vendor: 'CV. Kemasindo',
      worth: 7800000,
      eta: '29/11/2025',
      status_code: 3,
      status: 'Overdue'
    },
    {
      po_no: 'PO-01512',
      vendor: 'PT. Lining Jaya',
      worth: 21000000,
      eta: '29/11/2025',
      status_code: 4,
      status: 'Received'
    },
    {
      po_no: 'PO-01590',
      vendor: 'PT. Trims Abadi',
      worth: 11500000,
      eta: '29/11/2025',
      status_code: 1,
      status: 'Pending'
    },
    {
      po_no: 'PO-01577',
      vendor: 'PT. Labelindo',
      worth: 5200000,
      eta: '29/11/2025',
      status_code: 2,
      status: 'Open'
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
                placeholder="Cari PO / Vendor / ETA..."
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
              <span>Create PO</span>
            </button>
          </div>
        </div>
      </div>
      <div className="bg-white shadow rounded-lg">
        <div className="flex items-end p-5">
          <div className="flex-1 text-xl font-bold">Purchase Order (PO)</div>
          <div className="border border-gray-200 text-sm px-2 py-1 rounded-lg">
            <span className="text-semiwarning">Draft</span> / <span className="text-warning">Pending</span> / <span className="text-info">Open</span> / <span className="text-primary">Close</span> / <span className="text-primary">Overdue</span> / <span className="text-success">Received</span>
          </div>
        </div>
        <table className="table-custom2">
          <thead>
            <tr>
              <th>PO No</th>
              <th className="text-left">Vendor</th>
              <th className="text-left">Worth</th>
              <th>ETA</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((a: any, b: number) => {
              return (
                <tr key={b}>
                  <th>{a.po_no}</th>
                  <td>{a.vendor}</td>
                  <td>{parseRupiah({amount: a.worth, prefix: true, decimal: true})}</td>
                  <td className="text-center">{a.eta}</td>
                  <td className="text-center">
                    {a.status_code === 2 && (
                      <div className="bg-info text-sm inline-block px-3 py-1 rounded-md text-white">
                        {a.status}
                      </div>
                    )}
                    {a.status_code === 3 && (
                      <div className="bg-primary text-sm inline-block px-3 py-1 rounded-md text-white">
                        {a.status}
                      </div>
                    )}
                    {a.status_code === 4 && (
                      <div className="bg-success text-sm inline-block px-3 py-1 rounded-md text-white">
                        {a.status}
                      </div>
                    )}
                    {a.status_code === 1 && (
                      <div className="bg-warning text-sm inline-block px-3 py-1 rounded-md text-white">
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
            Showing 1 to 6 of 57 entries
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