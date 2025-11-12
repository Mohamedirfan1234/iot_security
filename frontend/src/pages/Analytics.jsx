import { useState } from "react";
import { motion } from "framer-motion";
import { ChartBarIcon, ArrowDownTrayIcon } from "@heroicons/react/24/solid";
import Chart from "../components/Chart";

export default function Analytics() {
  const [dataRange, setDataRange] = useState("1h");
  const [selectedMetric, setSelectedMetric] = useState("all");

  const mockChartData = {
    heartRate: [
      { time: "10:00", value: 72 },
      { time: "10:10", value: 75 },
      { time: "10:20", value: 73 },
      { time: "10:30", value: 78 },
      { time: "10:40", value: 76 },
      { time: "10:50", value: 74 },
    ],
    spo2: [
      { time: "10:00", value: 98 },
      { time: "10:10", value: 97 },
      { time: "10:20", value: 98 },
      { time: "10:30", value: 99 },
      { time: "10:40", value: 98 },
      { time: "10:50", value: 97 },
    ],
    temperature: [
      { time: "10:00", value: 36.5 },
      { time: "10:10", value: 36.6 },
      { time: "10:20", value: 36.4 },
      { time: "10:30", value: 36.5 },
      { time: "10:40", value: 36.7 },
      { time: "10:50", value: 36.5 },
    ],
  };

  const handleExport = () => {
    console.log("Exporting data...");
    alert("Data export feature - CSV file will be downloaded");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <ChartBarIcon className="h-8 w-8 text-blue-600" />
                <h1 className="text-3xl font-bold text-slate-800">Analytics & Reports</h1>
              </div>
              <p className="text-slate-600">Visualize and analyze your IoT data</p>
            </div>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ArrowDownTrayIcon className="h-5 w-5" />
              Export Data
            </button>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <label className="text-slate-700 font-medium mr-2">Time Range:</label>
              <select
                value={dataRange}
                onChange={(e) => setDataRange(e.target.value)}
                className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="1h">Last Hour</option>
                <option value="6h">Last 6 Hours</option>
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
              </select>
            </div>
            <div>
              <label className="text-slate-700 font-medium mr-2">Metric:</label>
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Metrics</option>
                <option value="heartRate">Heart Rate</option>
                <option value="spo2">Blood Oxygen</option>
                <option value="temperature">Temperature</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Charts */}
        <div className="space-y-6">
          {(selectedMetric === "all" || selectedMetric === "heartRate") && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Chart
                title="Heart Rate Trends"
                data={mockChartData.heartRate}
                color="#ef4444"
                unit="BPM"
              />
            </motion.div>
          )}

          {(selectedMetric === "all" || selectedMetric === "spo2") && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Chart
                title="Blood Oxygen Levels"
                data={mockChartData.spo2}
                color="#10b981"
                unit="%"
              />
            </motion.div>
          )}

          {(selectedMetric === "all" || selectedMetric === "temperature") && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Chart
                title="Body Temperature"
                data={mockChartData.temperature}
                color="#3b82f6"
                unit="°C"
              />
            </motion.div>
          )}
        </div>

        {/* Statistics Summary */}
        <motion.div
          className="mt-6 bg-white rounded-xl shadow-sm border border-slate-200 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Summary Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-red-50 rounded-lg">
              <h3 className="text-sm text-red-600 font-medium mb-1">Heart Rate</h3>
              <p className="text-2xl font-bold text-red-700">74 BPM</p>
              <p className="text-sm text-red-600 mt-1">Average</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="text-sm text-green-600 font-medium mb-1">Blood Oxygen</h3>
              <p className="text-2xl font-bold text-green-700">98%</p>
              <p className="text-sm text-green-600 mt-1">Average</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="text-sm text-blue-600 font-medium mb-1">Temperature</h3>
              <p className="text-2xl font-bold text-blue-700">36.5°C</p>
              <p className="text-sm text-blue-600 mt-1">Average</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
