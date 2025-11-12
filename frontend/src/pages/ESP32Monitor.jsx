import { motion } from "framer-motion";
import { 
  CpuChipIcon,
  ArrowPathIcon,
  CloudArrowUpIcon,
  ShieldCheckIcon,
  LockClosedIcon,
  WifiIcon,
  BoltIcon
} from "@heroicons/react/24/solid";
import { useFirebaseData } from "../hooks/useFirebaseData";
import ESP32Status from "../components/ESP32Status";
import Chart from "../components/Chart";
import DataExport from "../components/DataExport";
import SimulatorControl from "../components/SimulatorControl";

export default function ESP32Monitor() {
  const { data, latestReading, loading, error, encryptionStatus } = useFirebaseData(20);

  // Generate random chart data when no real data is available
  const generateRandomData = (field) => {
    const now = new Date();
    const dataPoints = [];
    
    for (let i = 9; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * 30000); // 30 seconds apart
      let value;
      
      switch (field) {
        case 'heartRate':
          value = Math.round(65 + Math.random() * 25); // 65-90 BPM
          break;
        case 'spo2':
          value = Math.round((97 + Math.random() * 3) * 10) / 10; // 97-100%
          break;
        case 'temperature':
          value = Math.round((36.2 + Math.random() * 1.0) * 10) / 10; // 36.2-37.2°C
          break;
        default:
          value = Math.random() * 100;
      }
      
      dataPoints.push({
        time: timestamp.toLocaleTimeString('en-US', { 
          hour12: false, 
          hour: '2-digit', 
          minute: '2-digit', 
          second: '2-digit' 
        }),
        value: value
      });
    }
    
    return dataPoints;
  };

  // Prepare chart data
  const getChartData = (field) => {
    if (data && data.length > 0) {
      // Use real data if available
      return data
        .slice(0, 10)
        .reverse()
        .map((reading, index) => {
          const timestamp = reading.timestamp ? new Date(parseInt(reading.timestamp)) : new Date();
          return {
            time: timestamp.toLocaleTimeString('en-US', { 
              hour12: false, 
              hour: '2-digit', 
              minute: '2-digit', 
              second: '2-digit' 
            }),
            value: parseFloat(reading[field]) || 0
          };
        });
    } else {
      // Generate random data for demonstration
      return generateRandomData(field);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="w-full px-6 py-8">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <CpuChipIcon className="h-8 w-8 text-blue-600" />
                <h1 className="text-3xl font-bold text-slate-800">ESP32 Live Monitor</h1>
              </div>
              <p className="text-slate-600">Real-time data from your ESP32 device</p>
            </div>
            
            <div className="flex items-center gap-3">
              <motion.div
                className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <LockClosedIcon className="h-5 w-5" />
                <span className="font-medium">AES-256 Encrypted</span>
              </motion.div>
              
              <motion.div
                className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <CloudArrowUpIcon className="h-5 w-5" />
                <span className="font-medium">Live</span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ESP32 Status and Simulator Control */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <ESP32Status />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <SimulatorControl />
          </motion.div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <motion.div
              className="h-12 w-12 border-4 border-blue-500 border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-red-800 font-semibold mb-2">Connection Error</p>
            <p className="text-red-600 text-sm">{error}</p>
          </motion.div>
        )}

        {/* Real-time Charts */}
        {!loading && data.length > 0 && (
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Chart
                title="Heart Rate (BPM)"
                data={getChartData('heartRate')}
                color="#ef4444"
                unit="BPM"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Chart
                title="Blood Oxygen (SpO2)"
                data={getChartData('spo2')}
                color="#10b981"
                unit="%"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Chart
                title="Body Temperature"
                data={getChartData('temperature')}
                color="#3b82f6"
                unit="°C"
              />
            </motion.div>
          </div>
        )}

        {/* No Data State */}
        {!loading && data.length === 0 && !error && (
          <motion.div
            className="bg-yellow-50 border border-yellow-200 rounded-xl p-8 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <ArrowPathIcon className="h-16 w-16 text-yellow-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-yellow-800 mb-2">
              Waiting for ESP32 Data
            </h3>
            <p className="text-yellow-700 mb-4">
              No sensor data received yet. Choose your connection method:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-6">
              <div className="bg-white p-6 rounded-lg border-2 border-purple-200">
                <h4 className="font-semibold text-purple-800 mb-3 flex items-center gap-2">
                  <BoltIcon className="h-5 w-5" />
                  USB Serial Bridge (Recommended)
                </h4>
                <ul className="text-left space-y-2 text-slate-700 text-sm">
                  <li>✓ ESP32 connected via USB</li>
                  <li>✓ Upload esp32_usb_serial.ino</li>
                  <li>✓ Run: python serial_bridge.py</li>
                  <li>✓ No WiFi required</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-lg border-2 border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                  <WifiIcon className="h-5 w-5" />
                  WiFi Direct
                </h4>
                <ul className="text-left space-y-2 text-slate-700 text-sm">
                  <li>✓ Configure WiFi credentials</li>
                  <li>✓ Upload esp32_encrypted_iot.ino</li>
                  <li>✓ ESP32 connects to Firebase</li>
                  <li>✓ Wireless operation</li>
                </ul>
              </div>
            </div>
            
            <div className="flex gap-4 justify-center">
              <a
                href="/USB_SERIAL_BRIDGE_SETUP.md"
                className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                USB Bridge Guide
              </a>
              <a
                href="/ENCRYPTION_INTEGRATION_GUIDE.md"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                WiFi Setup Guide
              </a>
            </div>
          </motion.div>
        )}

        {/* Data Export Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6"
        >
          <DataExport />
        </motion.div>

        {/* Data Table */}
        {!loading && data.length > 0 && (
          <motion.div
            className="mt-6 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-800">Recent Readings</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase">Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase">Heart Rate</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase">SpO2</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase">Temperature</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase">Device</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase">Source</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase">Security</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {data.slice(0, 10).map((reading, index) => (
                    <motion.tr
                      key={reading.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-slate-50"
                    >
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {new Date(parseInt(reading.timestamp)).toLocaleTimeString()}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-red-600">
                        {reading.heartRate} BPM
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-green-600">
                        {reading.spo2}%
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-blue-600">
                        {reading.temperature}°C
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {reading.deviceId}
                      </td>
                      <td className="px-6 py-4">
                        {reading.source === 'USB_BRIDGE' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                            <BoltIcon className="h-3 w-3" />
                            USB Bridge
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                            <WifiIcon className="h-3 w-3" />
                            WiFi
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {reading.encrypted && reading.integrityValid ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                            <ShieldCheckIcon className="h-3 w-3" />
                            Verified
                          </span>
                        ) : reading.encrypted ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                            <LockClosedIcon className="h-3 w-3" />
                            Encrypted
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                            Plain
                          </span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
