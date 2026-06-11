import React from "react";
import { BarChart3 } from "lucide-react";

const ConfusionMatrix = ({ confusionMatrix, classLabels }) => {
  if (!confusionMatrix) {
    return null;
  }

  const matrix = confusionMatrix;
  const n = matrix.length;

  // Calculate max value for color scaling
  const maxValue = Math.max(...matrix.flat());

  const getColor = (value) => {
    const ratio = value / maxValue;
    if (ratio < 0.3) return "bg-green-100 text-green-900";
    if (ratio < 0.6) return "bg-yellow-100 text-yellow-900";
    return "bg-red-100 text-red-900";
  };

  return (
    <div className="bg-white rounded-lg shadow-card p-8 mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <BarChart3 className="w-6 h-6 text-primary" />
        Confusion Matrix
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-center border-collapse">
          <thead>
            <tr>
              <th className="p-3 text-gray-700 font-semibold border border-gray-300">
                Predicted →
              </th>
              {classLabels.map((label, idx) => (
                <th
                  key={idx}
                  className="p-3 text-gray-700 font-semibold border border-gray-300 bg-gray-50"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, rowIdx) => (
              <tr key={rowIdx}>
                <td className="p-3 text-gray-700 font-semibold border border-gray-300 bg-gray-50">
                  {classLabels[rowIdx]} ↓
                </td>
                {row.map((value, colIdx) => (
                  <td
                    key={`${rowIdx}-${colIdx}`}
                    className={`p-4 border border-gray-300 font-bold text-lg ${getColor(
                      value
                    )} transition-colors duration-200`}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-900 text-sm">
          <strong>How to read:</strong> Rows represent actual labels, columns
          represent predicted labels. Diagonal values (green) are correct
          predictions. Off-diagonal values (yellow/red) are misclassifications.
        </p>
      </div>
    </div>
  );
};

export default ConfusionMatrix;
