import React, { useState } from "react";
import { Play, AlertCircle, Loader } from "lucide-react";
import axios from "axios";

const ModelTraining = ({ data, splitRatio, onTrainingComplete }) => {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("logistic_regression");
  const [isTraining, setIsTraining] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  if (!data || !data.rows || data.rows.length === 0) {
    return null;
  }

  const algorithms = [
    {
      id: "logistic_regression",
      name: "Logistic Regression",
      description: "Fast, interpretable linear classifier",
    },
    {
      id: "decision_tree",
      name: "Decision Tree",
      description: "Non-linear, tree-based classifier",
    },
    {
      id: "knn",
      name: "K-Nearest Neighbors",
      description: "Instance-based, simple classifier",
    },
    {
      id: "random_forest",
      name: "Random Forest",
      description: "Ensemble method, high accuracy",
    },
  ];

  const handleTrainModel = async () => {
    setIsTraining(true);
    setError(null);
    setResults(null);

    try {
      const response = await axios.post("http://localhost:5000/api/train", {
        data: data.rows,
        headers: data.headers,
        algorithm: selectedAlgorithm,
        test_size: (100 - splitRatio) / 100,
      });

      setResults(response.data);
      if (onTrainingComplete) {
        onTrainingComplete(response.data);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Error training model. Ensure backend is running."
      );
      console.error("Training error:", err);
    } finally {
      setIsTraining(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-card p-8 mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Play className="w-6 h-6 text-primary" />
        Step 3: Model Training & Evaluation
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Algorithm Selection */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Select Classification Algorithm
          </h3>
          <div className="space-y-3">
            {algorithms.map((algo) => (
              <label
                key={algo.id}
                className="flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all duration-200"
                style={{
                  borderColor:
                    selectedAlgorithm === algo.id ? "#3b82f6" : "#e5e7eb",
                  backgroundColor:
                    selectedAlgorithm === algo.id ? "#eff6ff" : "#f9fafb",
                }}
              >
                <input
                  type="radio"
                  name="algorithm"
                  value={algo.id}
                  checked={selectedAlgorithm === algo.id}
                  onChange={(e) => setSelectedAlgorithm(e.target.value)}
                  className="mt-1 w-4 h-4 accent-primary"
                />
                <div className="ml-3 flex-1">
                  <p className="font-semibold text-gray-800">{algo.name}</p>
                  <p className="text-sm text-gray-600">{algo.description}</p>
                </div>
              </label>
            ))}
          </div>

          {/* Train Button */}
          <button
            onClick={handleTrainModel}
            disabled={isTraining}
            className="w-full mt-6 bg-gradient-to-r from-primary to-blue-700 text-white font-bold py-3 rounded-lg hover:shadow-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
          >
            {isTraining ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Training...
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Train Model
              </>
            )}
          </button>
        </div>

        {/* Results Display */}
        <div>
          {error && (
            <div className="bg-red-50 border border-red-300 rounded-lg p-4 mb-6 flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {results && (
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
                <p className="text-gray-600 text-sm mb-1">Accuracy Score</p>
                <p className="text-4xl font-bold text-primary">
                  {(results.accuracy * 100).toFixed(2)}%
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
                <p className="text-gray-600 text-sm mb-1">Precision Score</p>
                <p className="text-3xl font-bold text-green-600">
                  {(results.precision * 100).toFixed(2)}%
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg p-6 border border-purple-200">
                <p className="text-gray-600 text-sm mb-1">Recall Score</p>
                <p className="text-3xl font-bold text-purple-600">
                  {(results.recall * 100).toFixed(2)}%
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg p-6 border border-orange-200">
                <p className="text-gray-600 text-sm mb-1">F1 Score</p>
                <p className="text-3xl font-bold text-orange-600">
                  {(results.f1 * 100).toFixed(2)}%
                </p>
              </div>
            </div>
          )}

          {!results && !isTraining && (
            <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
              <p className="text-gray-600 text-sm">
                Select an algorithm and click "Train Model" to see results
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModelTraining;
