import React, { useRef } from "react";
import { Upload, AlertCircle, CheckCircle } from "lucide-react";

const DataUpload = ({ onDataLoaded, isLoading, fileName }) => {
  const fileInputRef = useRef(null);

  const handleFileSelect = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const csv = e.target?.result;
        const lines = csv.split("\n");
        const headers = lines[0].split(",").map((h) => h.trim());
        const rows = lines
          .slice(1)
          .filter((line) => line.trim())
          .map((line) => {
            const values = line.split(",").map((v) => v.trim());
            const row = {};
            headers.forEach((header, index) => {
              row[header] = isNaN(values[index])
                ? values[index]
                : parseFloat(values[index]);
            });
            return row;
          });

        onDataLoaded({ headers, rows, fileName: file.name });
      } catch (error) {
        console.error("Error parsing CSV:", error);
        alert("Error parsing CSV file. Please ensure it's properly formatted.");
      }
    };
    reader.readAsText(file);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-white rounded-lg shadow-card p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Step 1: Data Ingestion & Understanding
      </h2>

      <div className="mb-8">
        <div
          className="border-2 border-dashed border-blue-300 rounded-lg p-12 text-center cursor-pointer hover:bg-blue-50 transition-colors duration-200"
          onClick={handleUploadClick}
        >
          <Upload className="w-12 h-12 text-blue-500 mx-auto mb-4" />
          <p className="text-lg font-semibold text-gray-800 mb-2">
            Upload CSV File
          </p>
          <p className="text-gray-600 mb-4">
            Drag and drop or click to select a CSV file
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleUploadClick();
            }}
            className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
          >
            Select File
          </button>
        </div>
      </div>

      {fileName && (
        <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg mb-6">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <span className="text-green-800">File loaded: {fileName}</span>
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <p className="text-blue-800 text-sm">
          <strong>Supported Format:</strong> CSV files with headers. The last
          column should contain the target/label for classification.
        </p>
      </div>
    </div>
  );
};

export default DataUpload;
