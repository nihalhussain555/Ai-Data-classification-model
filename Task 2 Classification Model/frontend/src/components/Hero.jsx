import React from "react";
import { BarChart3, Database, Zap, TrendingUp } from "lucide-react";

const Hero = ({ metrics }) => {
  return (
    <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl sm:text-6xl font-bold mb-4">
          AI Data Classification
        </h1>
        <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl">
          An interactive platform to explore supervised learning. Upload your dataset, train a classification model, and visualize results in real-time.
        </p>
        <p className="text-lg text-blue-200">
          AI Internship Project • Interactive Machine Learning Demo
        </p>
      </div>
    </div>
  );
};

const MetricsCard = ({ icon: Icon, title, value, subtitle }) => {
  return (
    <div className="bg-white rounded-lg shadow-card p-6 hover:shadow-hover transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <div className="text-3xl font-bold text-primary mb-2">{value}</div>
      <p className="text-sm text-gray-600">{subtitle}</p>
    </div>
  );
};

const MetricsSection = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      <MetricsCard
        icon={Database}
        title="Dataset Size"
        value={metrics.datasetSize}
        subtitle="Total rows loaded"
      />
      <MetricsCard
        icon={Zap}
        title="Model Accuracy"
        value={metrics.accuracy || "N/A"}
        subtitle="Classification performance"
      />
      <MetricsCard
        icon={BarChart3}
        title="Algorithm"
        value={metrics.algorithm || "None"}
        subtitle="Currently selected"
      />
      <MetricsCard
        icon={TrendingUp}
        title="Status"
        value={metrics.status}
        subtitle="Application state"
      />
    </div>
  );
};

export { Hero, MetricsCard, MetricsSection };
