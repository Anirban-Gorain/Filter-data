// src/components/Filters.jsx
import React, { useEffect, useState } from "react";
import api from "../api/axios";

const Filters = () => {
  const [filters, setFilters] = useState({
    categories: [],
    branches: [],
    suppliers: [],
    article_nos: [],
  });

  const [selected, setSelected] = useState({
    category: "",
    branch: "",
    suppliers: "",
    article_no: "",
  });

  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const res = await api.get("/filters/options");
        console.log(res.data);

        setFilters(res.data);
      } catch (err) {
        console.error("Error fetching filter options:", err);
      }
    };

    fetchFilters();
  }, []);

  const handleChange = (e) => {
    setSelected((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFilter = async () => {
    try {
      const params = new URLSearchParams();

      if (selected.category) params.append("category", selected.category);
      if (selected.branch) params.append("branch", selected.branch);
      if (selected.suppliers) params.append("suppliers", selected.suppliers);
      if (selected.article_no) params.append("article_no", selected.article_no);

      const res = await api.get(`/filter?${params.toString()}`);
      setData(res.data);
    } catch (err) {
      console.error("Error fetching filtered data:", err);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-6">Filter Data</h2>

      {/* Filter Dropdowns */}
      {[
        { key: "category", label: "categories" },
        { key: "branch", label: "branches" },
        { key: "suppliers", label: "suppliers" },
        { key: "article_no", label: "article_nos" },
      ].map(({ key, label }) => (
        <div key={key} className="mb-4">
          <label className="mr-2 capitalize font-medium">
            {key.replace("_", " ")}:
          </label>
          <select
            name={key}
            value={selected[key]}
            onChange={handleChange}
            className="border rounded px-3 py-1 focus:outline-none focus:ring focus:border-blue-500"
          >
            <option value="">Select</option>
            {filters[label]?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      ))}

      <button
        onClick={handleFilter}
        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Apply Filter
      </button>

      {/* Filtered Result */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4">Filtered Data:</h3>
        {data.length === 0 ? (
          <p className="text-gray-600">No data found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="border px-4 py-2">Category</th>
                  <th className="border px-4 py-2">Branch</th>
                  <th className="border px-4 py-2">Suppliers</th>
                  <th className="border px-4 py-2">Article No</th>
                  <th className="border px-4 py-2">Total Qty</th>
                  <th className="border px-4 py-2">Total Amount</th>
                  <th className="border px-4 py-2">Total Cost</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row, idx) => (
                  <tr key={idx} className="even:bg-gray-50">
                    <td className="border px-4 py-2">{row.category}</td>
                    <td className="border px-4 py-2">{row.branch}</td>
                    <td className="border px-4 py-2">{row.suppliers}</td>
                    <td className="border px-4 py-2">{row.article_no}</td>
                    <td className="border px-4 py-2">{row.total_qty}</td>
                    <td className="border px-4 py-2">{row.total_amount}</td>
                    <td className="border px-4 py-2">{row.total_cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Filters;
