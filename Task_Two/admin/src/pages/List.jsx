import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
} from "@tanstack/react-table";
import { Trash2 } from "lucide-react";

const List = ({ token }) => {
  const [list, setList] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);
  const navigate = useNavigate(); // Hook for navigation

  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");
      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/product/remove",
        { id },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const columns = [
    {
      accessorKey: "image",
      header: "Image",
      cell: (info) => (
        <img className="w-12" src={info.getValue()[0]} alt="Product" />
      ),
    },
    { accessorKey: "name", header: "Name" },
    { accessorKey: "category", header: "Category" },
    {
      accessorKey: "price",
      header: "Price",
      cell: (info) => `${currency} ${info.getValue()}`,
    },
    {
      accessorKey: "action",
      header: "Action",
      cell: (info) => (
        <div className="flex justify-center">
          <button
            onClick={() => removeProduct(info.row.original._id)}
            className="text-red-500 hover:text-red-700"
          >
            <Trash2 size={20} />
          </button>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: list,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      globalFilter,
      sorting,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
  });

  const totalEntries = list.length;
  const pageIndex = table.getState().pagination.pageIndex;
  const pageSize = table.getState().pagination.pageSize;
  const startEntry = pageIndex * pageSize + 1;
  const endEntry = Math.min((pageIndex + 1) * pageSize, totalEntries);

  return (
    <>
      <p className="mb-2 text-lg font-semibold">All Products List</p>

      {/* Search Bar + Add Item Button */}
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="border px-3 py-1 rounded w-full md:w-1/3"
        />

        {/* Add Item Button */}
        <button
          onClick={() => navigate("/add")} // Navigates to "/add"
          className="ml-2 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-300 whitespace-nowrap
    sm:px-6 sm:py-3 md:px-8 md:py-4 lg:px-4 lg:py-2 cursor-pointer"
        >
          Add Item
        </button>
      </div>

      {/* No Records Found Message */}
      {table.getRowModel().rows.length === 0 && (
        <p className="text-center text-gray-500">No products found</p>
      )}

      {/* Table */}
      {table.getRowModel().rows.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="border p-2 cursor-pointer"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {header.column.getIsSorted() === "asc"
                        ? " 🔼"
                        : header.column.getIsSorted() === "desc"
                        ? " 🔽"
                        : ""}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="border p-2">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Info */}
      <p className="mt-4 text-gray-600 text-center">
        {totalEntries > 0
          ? `Showing ${startEntry} to ${endEntry} of ${totalEntries} entries`
          : "No products available"}
      </p>

      {/* Pagination Buttons */}
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="px-3 py-1 border rounded bg-gray-200"
        >
          Previous
        </button>
        <p>
          Page {pageIndex + 1} of {Math.ceil(totalEntries / pageSize)}
        </p>
        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="px-3 py-1 border rounded bg-gray-200"
        >
          Next
        </button>
      </div>
    </>
  );
};

export default List;
