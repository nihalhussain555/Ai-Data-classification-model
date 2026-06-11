import React, { useState } from "react";
import { Hero, MetricsSection } from "./components/Hero";
import DataUpload from "./components/DataUpload";
import DataPreview from "./components/DataPreview";
import DataSplit from "./components/DataSplit";
import ModelTraining from "./components/ModelTraining";
import ConfusionMatrix from "./components/ConfusionMatrix";

import "./App.css";

function App() {
  const [data, setData] = useState(null);
  const [splitRatio, setSplitRatio] = useState(80);
  const [trainingResults, setTrainingResults] = useState(null);
  const [metrics, setMetrics] = useState({
    datasetSize: "0",
    accuracy: "N/A",
    algorithm: "None",
    status: "Ready",
  });

  const handleDataLoaded = (loadedData) => {
    setData(loadedData);
    setMetrics({
      datasetSize: loadedData.rows.length.toString(),
      accuracy: "N/A",
      algorithm: "None",
      status: "Data Loaded",
    });
  };

  const handleTrainingComplete = (results) => {
    setTrainingResults(results);
    setMetrics({
      datasetSize: data.rows.length.toString(),
      accuracy: `${(results.accuracy * 100).toFixed(2)}%`,
      algorithm: results.algorithm || "Trained",
      status: "Model Trained",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Hero metrics={metrics} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <MetricsSection metrics={metrics} />

        <div className="space-y-8">
          <DataUpload
            onDataLoaded={handleDataLoaded}
            fileName={data?.fileName}
          />

          {data && (
            <>
              <DataPreview data={data} />
              <DataSplit
                data={data}
                onSplitChange={setSplitRatio}
                splitRatio={splitRatio}
              />
              <ModelTraining
                data={data}
                splitRatio={splitRatio}
                onTrainingComplete={handleTrainingComplete}
              />
            </>
          )}

          {trainingResults && (
            <ConfusionMatrix
              confusionMatrix={trainingResults.confusion_matrix}
              classLabels={trainingResults.class_labels}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
