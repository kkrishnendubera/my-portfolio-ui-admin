"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

interface TableRow {
  name: string;
  releaseDate: string;
  downloads: number;
  growth: string;
}

const dummyData: TableRow[] = [
  {
    name: "Flowbite",
    releaseDate: "2021/25/09",
    downloads: 269000,
    growth: "49%",
  },
  {
    name: "React",
    releaseDate: "2013/24/05",
    downloads: 4500000,
    growth: "24%",
  },
  {
    name: "Angular",
    releaseDate: "2010/20/09",
    downloads: 2800000,
    growth: "17%",
  },
  { name: "Vue", releaseDate: "2014/12/02", downloads: 3600000, growth: "30%" },
  {
    name: "Svelte",
    releaseDate: "2016/26/11",
    downloads: 1200000,
    growth: "57%",
  },
  {
    name: "Ember",
    releaseDate: "2011/08/12",
    downloads: 500000,
    growth: "44%",
  },
  {
    name: "Backbone",
    releaseDate: "2010/13/10",
    downloads: 300000,
    growth: "9%",
  },
  {
    name: "jQuery",
    releaseDate: "2006/28/01",
    downloads: 6000000,
    growth: "5%",
  },
  {
    name: "Bootstrap",
    releaseDate: "2011/19/08",
    downloads: 1800000,
    growth: "12%",
  },
  {
    name: "Foundation",
    releaseDate: "2011/23/09",
    downloads: 700000,
    growth: "8%",
  },
  { name: "Bulma", releaseDate: "2016/24/10", downloads: 500000, growth: "7%" },
  {
    name: "Next.js",
    releaseDate: "2016/25/10",
    downloads: 2300000,
    growth: "45%",
  },
  {
    name: "Nuxt.js",
    releaseDate: "2016/16/10",
    downloads: 900000,
    growth: "50%",
  },
  {
    name: "Meteor",
    releaseDate: "2012/17/01",
    downloads: 1000000,
    growth: "10%",
  },
  {
    name: "Aurelia",
    releaseDate: "2015/08/07",
    downloads: 200000,
    growth: "20%",
  },
  {
    name: "Inferno",
    releaseDate: "2016/27/09",
    downloads: 100000,
    growth: "35%",
  },
  {
    name: "Preact",
    releaseDate: "2015/16/08",
    downloads: 600000,
    growth: "28%",
  },
  { name: "Lit", releaseDate: "2018/28/05", downloads: 400000, growth: "60%" },
  {
    name: "Alpine.js",
    releaseDate: "2019/02/11",
    downloads: 300000,
    growth: "70%",
  },
  {
    name: "Stimulus",
    releaseDate: "2018/06/03",
    downloads: 150000,
    growth: "25%",
  },
  {
    name: "Solid",
    releaseDate: "2021/05/07",
    downloads: 250000,
    growth: "80%",
  },
];

type SortKey = keyof TableRow;

export default function GalleryListPage() {
  const router = useRouter();

  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortAsc, setSortAsc] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Filter & sort
  const filteredData = useMemo(() => {
    const filtered = dummyData.filter((row) =>
      Object.values(row).some((val) =>
        String(val).toLowerCase().includes(search.toLowerCase()),
      ),
    );

    filtered.sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (typeof valA === "number" && typeof valB === "number") {
        return sortAsc ? valA - valB : valB - valA;
      }
      return sortAsc
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });

    return filtered;
  }, [search, sortKey, sortAsc]);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="mb-4 text-2xl font-bold">CMS Gallery List</h1>

      <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <label>Rows per page:</label>
          <select
            aria-label="Rows per page"
            value={rowsPerPage}
            onChange={(e) => setRowsPerPage(Number(e.target.value))}
            className="rounded border px-2 py-1"
          >
            {[1, 2, 10, 20, 50].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <input
          type="text"
          placeholder="Search..."
          className="w-full rounded border px-3 py-1 sm:w-64"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {(
                ["name", "releaseDate", "downloads", "growth"] as SortKey[]
              ).map((key) => (
                <th
                  key={key}
                  className="cursor-pointer select-none px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                  onClick={() => handleSort(key)}
                >
                  <div className="flex items-center gap-1">
                    {key === "name"
                      ? "Name"
                      : key === "releaseDate"
                        ? "Release Date"
                        : key === "downloads"
                          ? "NPM Downloads"
                          : "Growth"}
                    <svg
                      className={`h-4 w-4 text-gray-400 transition-transform ${
                        sortKey === key && !sortAsc ? "rotate-180" : ""
                      }`}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 15l4 4 4-4m0-6l-4-4-4 4"
                      />
                    </svg>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {paginatedData.map((row, index) => (
              <tr
                key={index}
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => router.push(`/details/${row.name}`)}
              >
                <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">
                  {row.name}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  {row.releaseDate}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  {row.downloads.toLocaleString()}
                </td>
                <td className="whitespace-nowrap px-6 py-4">{row.growth}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-between">
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <div className="flex gap-2">
          <button
            className="rounded border px-3 py-1 disabled:opacity-50"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Prev
          </button>
          <button
            className="rounded border px-3 py-1 disabled:opacity-50"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
