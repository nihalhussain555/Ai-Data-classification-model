import React from "react";
import { Eye } from "lucide-react";

const DataPreview = ({ data }) => {
  if (!data || !data.rows || data.rows.length === 0) {
    return null;
  }

  const headers = data.headers || [];
  const rows = data.rows.slice(0, 10);

  return (
    <div className="bg-white rounded-lg shadow-card p-8 mt-8">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Eye className="w-5 h-5 text-primary" />
        Data Preview (First 10 Rows)
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 border-b-2 border-gray-300">
              {headers.map((header) => (
                <th
                  key={header}
                  className="px-4 py-3 text-left font-semibold text-gray-800"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr
                key={idx}
                className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                {headers.map((header) => (
                  <td
                    key={`${idx}-${header}`}
                    className="px-4 py-3 text-gray-700"
                  >
                    {typeof row[header] === "number"
                      ? row[header].toFixed(2)
                      : row[header]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-gray-600 text-sm mt-4">
        Total rows: <strong>{data.rows.length}</strong> | Features:{" "}
        <strong>{headers.length}</strong>
      </p>
    </div>
  );
};

export default DataPreview;
