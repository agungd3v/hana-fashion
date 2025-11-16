"use client";

import { parseRupiah } from "@/utils/functions";
import moment from "moment";

export default function Invoices() {
  const data = [
    {
      'id': 8474733,
      'customer': 'Rajif Mahendra',
      'date': '2025-01-01',
      'amount': 20000
    },
    {
      'id': 8474732,
      'customer': 'Agung Ardiyanto',
      'date': '2025-01-01',
      'amount': 5000
    },
    {
      'id': 8474731,
      'customer': 'Airlangga Adi',
      'date': '2025-01-01',
      'amount': 50000
    },
    {
      'id': 8474730,
      'customer': 'Hendro Susilo',
      'date': '2025-01-01',
      'amount': 30000
    },
    {
      'id': 8474729,
      'customer': 'Danang Saputro',
      'date': '2025-01-01',
      'amount': 25000
    },
    {
      'id': 8474728,
      'customer': 'Susilowati',
      'date': '2025-01-01',
      'amount': 25000
    },
    {
      'id': 8474727,
      'customer': 'Bunga Prameswari',
      'date': '2025-01-01',
      'amount': 25000
    },
  ];

  return (
    <div className="bg-white p-5 shadow rounded-lg">
      <h3 className="text-lg font-bold">Invoices</h3>
      <hr className="text-gray-300 mt-3 mb-5" />
      <div className="overflow-x-auto">
        <table className="table-custom">
          <thead>
            <tr>
              <th className="w-15">No</th>
              <th className="text-left">Invoice ID</th>
              <th className="text-left">Customer</th>
              <th className="text-left">Date</th>
              <th className="text-left">Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d: any, i: number) => {
              return (
                <tr key={i}>
                  <th className="text-primary">{i + 1}</th>
                  <td>#{ d.id }</td>
                  <td>{ d.customer }</td>
                  <td>{ moment(d.date).format('MMMM DD YYYY') }</td>
                  <td>{ parseRupiah({amount: d.amount, prefix: true, decimal: true}) }</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}