import React, { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import { ChevronLeft, ChevronRight, MoreVertical } from "lucide-react";

const SellerDashboard = () => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [data] = useState([
    {
      name: "Prinkesh Patel",
      email: "prinkesh.p@yopmail.com",
      phone: "7989898998",
      date: "10-10-2025",
      status: "Pending",
      live: false,
    },
    {
      name: "Nirav Patel",
      email: "nirav.p@yopmail.com",
      phone: "9999999999",
      date: "11-10-2025",
      status: "Approved",
      live: true,
    },
    {
      name: "Jay Mehta",
      email: "jay.m@yopmail.com",
      phone: "8888888888",
      date: "12-10-2025",
      status: "Approved",
      live: true,
    },
  ]);

  const filteredData = useMemo(() => {
    return data.filter(
      (item) =>
        item.name.toLowerCase().includes(globalFilter.toLowerCase()) ||
        item.email.toLowerCase().includes(globalFilter.toLowerCase()) ||
        item.phone.includes(globalFilter)
    );
  }, [globalFilter, data]);

  const columns = useMemo(
    () => [
      {
        header: "Name",
        accessorKey: "name",
        cell: (info) => (
          <div>
            <p className="font-medium text-gray-800">{info.getValue()}</p>
            <p className="text-xs text-gray-500">32AUAF0659GIZW</p>
          </div>
        ),
      },
      {
        header: "Contact Details",
        accessorKey: "email",
        cell: (info) => {
          const row = info.row.original;
          return (
            <div>
              <p className="text-gray-700">{row.email}</p>
              <p className="text-sm text-gray-500">{row.phone}</p>
            </div>
          );
        },
      },
      {
        header: "Date",
        accessorKey: "date",
        cell: (info) => <span>Created: {info.getValue()}</span>,
      },
      {
        header: "Status",
        accessorKey: "status",
        cell: (info) => (
          <span
            className={`px-2 py-1 rounded text-xs font-medium ${
              info.getValue() === "Approved"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-600"
            }`}
          >
            {info.getValue()}
          </span>
        ),
      },
      {
        header: "Live",
        accessorKey: "live",
        cell: (info) => (
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={info.getValue()}
              onChange={() => {}}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:bg-green-500"></div>
            <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-4"></div>
          </label>
        ),
      },
      {
        header: "Action",
        cell: () => (
          <button className="p-2 text-gray-500 hover:text-gray-700">
            <MoreVertical size={18} />
          </button>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Seller</h1>
          <p className="text-sm text-gray-500">Home &gt; Seller</p>
        </div>
        <button className="bg-black text-white px-4 py-2 rounded-lg shadow hover:bg-gray-800">
          + Create Seller
        </button>
      </div>

      {/* Search */}
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="🔍 Type to search..."
          className="border border-gray-300 rounded-lg px-4 py-2 w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
        />

        <div className="flex items-center gap-2 text-sm">
          <span>Show</span>
          <select
            className="border border-gray-300 rounded px-2 py-1"
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
          >
            {[5, 10, 20].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <span>
            {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}-
            {(table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize} of{" "}
            {filteredData.length}
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full text-left text-sm text-gray-700">
          <thead className="bg-gray-100 border-b">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="px-4 py-3 font-semibold cursor-pointer select-none"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {{
                      asc: " 🔼",
                      desc: " 🔽",
                    }[header.column.getIsSorted()] ?? null}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-b hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center mt-4 space-x-2">
        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="px-3 py-1 border rounded disabled:opacity-50 flex items-center gap-1"
        >
          <ChevronLeft size={16} /> Prev
        </button>
        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="px-3 py-1 border rounded disabled:opacity-50 flex items-center gap-1"
        >
          Next <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default SellerDashboard;
