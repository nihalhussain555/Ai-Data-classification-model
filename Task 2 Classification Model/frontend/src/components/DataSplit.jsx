import React, { useState } from "react";
import { Sliders, AlertCircle } from "lucide-react";

const DataSplit = ({ data, onSplitChange, splitRatio }) => {
  if (!data || !data.rows || data.rows.length === 0) {
    return null;
  }

  const trainSize = Math.floor(data.rows.length * (splitRatio / 100));
  const testSize = data.rows.length - trainSize;

  return (
    <div className="bg-white rounded-lg shadow-card p-8 mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Sliders className="w-6 h-6 text-primary" />
        Step 2: Data Preprocessing (Train/Test Split)
      </h2>

      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <label className="block text-sm font-semibold text-gray-800 mb-4">
          Train/Test Split Ratio: <span className="text-primary">{splitRatio}% / {100 - splitRatio}%</span>
        </label>
        <input
          type="range"
          min="10"
          max="90"
          value={splitRatio}
          onChange={(e) => onSplitChange(parseInt(e.target.value))}
          className="w-full h-3 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div className="flex justify-between text-xs text-gray-600 mt-2">
          <span>10%</span>
          <span>50%</span>
          <span>90%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-blue-50 border border-blue-300 rounded-lg p-6">
          <p className="text-blue-900 font-semibold mb-2">Training Set</p>
          <div className="text-3xl font-bold text-blue-600 mb-1">{trainSize}</div>
          <p className="text-blue-700 text-sm">
            {((trainSize / data.rows.length) * 100).toFixed(1)}% of total data
          </p>
        </div>

        <div className="bg-green-50 border border-green-300 rounded-lg p-6">
          <p className="text-green-900 font-semibold mb-2">Testing Set</p>
          <div className="text-3xl font-bold text-green-600 mb-1">{testSize}</div>
          <p className="text-green-700 text-sm">
            {((testSize / data.rows.length) * 100).toFixed(1)}% of total data
          </p>
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-blue-500 to-blue-600 h-full transition-all duration-300"
          style={{ width: `${splitRatio}%` }}
        ></div>
      </div>
      <p className="text-center text-gray-600 text-sm mt-2">
        <span className="text-blue-600 font-semibold">Train</span> |{" "}
        <span className="text-gray-600 font-semibold">Test</span>
      </p>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-8 flex gap-3">
        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        <p className="text-yellow-800 text-sm">
          <strong>Best Practice:</strong> Use 70-80% for training and 20-30% for
          testing. Avoid extreme splits to ensure model generalization.
        </p>
      </div>
    </div>
  );
};

export default DataSplit;
