import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HeartIcon,
  EyeIcon,
  SunIcon,
  ShieldCheckIcon,
  ClockIcon,
  SignalIcon,
  BoltIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/solid";
import { useState, useEffect } from "react";

export default function Home() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [securityMode, setSecurityMode] = useState(3); // 1=None, 2=AES, 3=HMAC
  const [healthData, setHealthData] = useState({
    heartRate: 72,
    spo2: 98,
    temperature: 36.5,
    lastUpdate: new Date()
  });

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate real-time health data updates
  useEffect(() => {
    const dataTimer = setInterval(() => {
      setHealthData({
        heartRate: 70 + Math.floor(Math.random() * 10),
        spo2: 96 + Math.floor(Math.random() * 4),
        temperature: 36.2 + Math.random() * 0.8,
        lastUpdate: new Date()
      });
    }, 5000);
    return () => clearInterval(dataTimer);
  }, []);

  const getSecurityStatus = () => {
    switch(securityMode) {
      case 1: return { name: "No Security", color: "red", emoji: "🔓", status: "Vulnerable" };
      case 2: return { name: "AES-256", color: "yellow", emoji: "🔒", status: "Encrypted" };
      case 3: return { name: "HMAC", color: "green", emoji: "🛡️", status: "Integrity Protected" };
      default: return { name: "HMAC", color: "green", emoji: "🛡️", status: "Integrity Protected" };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Full-screen Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="w-full px-6 py-6">
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
            <div>
              <h1 className="text-3xl xl:text-4xl font-bold text-slate-800 mb-2">
                IoT Health Dashboard
              </h1>
              <p className="text-lg text-slate-600">
                Real-time Device Monitoring with Advanced Security
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Security Mode Switcher */}
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-600">Security Mode:</span>
                <div className="flex gap-2">
                  {[
                    { id: 1, name: "None", color: "red", emoji: "🔓" },
                    { id: 2, name: "AES", color: "yellow", emoji: "🔒" },
                    { id: 3, name: "HMAC", color: "green", emoji: "🛡️" }
                  ].map((mode) => (
                    <motion.button
                      key={mode.id}
                      onClick={() => setSecurityMode(mode.id)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        securityMode === mode.id
                          ? `bg-${mode.color}-100 text-${mode.color}-800 border-2 border-${mode.color}-300`
                          : 'bg-gray-100 text-gray-600 border-2 border-transparent hover:bg-gray-200'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {mode.emoji} {mode.name}
                    </motion.button>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <ClockIcon className="h-4 w-4" />
                {currentTime.toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-6 py-6 space-y-8">
        {/* Real-time Health Data Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Heart Rate Card */}
          <motion.div
            className="bg-white rounded-xl shadow-lg border border-slate-200 p-6"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-red-100 rounded-full">
                  <HeartIcon className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Heart Rate</h3>
                  <p className="text-sm text-slate-500">BPM</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <SignalIcon className="h-4 w-4" />
                <span className="text-xs font-medium">Live</span>
              </div>
            </div>
            
            <div className="text-center">
              <motion.div
                className="text-4xl font-bold text-slate-900 mb-2"
                key={healthData.heartRate}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {healthData.heartRate}
              </motion.div>
              <div className="text-sm text-slate-500">
                Last update: {healthData.lastUpdate.toLocaleTimeString()}
              </div>
            </div>
          </motion.div>

          {/* SpO2 Card */}
          <motion.div
            className="bg-white rounded-xl shadow-lg border border-slate-200 p-6"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-full">
                  <EyeIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Blood Oxygen</h3>
                  <p className="text-sm text-slate-500">SpO2 %</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <SignalIcon className="h-4 w-4" />
                <span className="text-xs font-medium">Live</span>
              </div>
            </div>
            
            <div className="text-center">
              <motion.div
                className="text-4xl font-bold text-slate-900 mb-2"
                key={healthData.spo2}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {healthData.spo2}%
              </motion.div>
              <div className="text-sm text-slate-500">
                Last update: {healthData.lastUpdate.toLocaleTimeString()}
              </div>
            </div>
          </motion.div>

          {/* Temperature Card */}
          <motion.div
            className="bg-white rounded-xl shadow-lg border border-slate-200 p-6"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-orange-100 rounded-full">
                  <SunIcon className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Temperature</h3>
                  <p className="text-sm text-slate-500">°C</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <SignalIcon className="h-4 w-4" />
                <span className="text-xs font-medium">Live</span>
              </div>
            </div>
            
            <div className="text-center">
              <motion.div
                className="text-4xl font-bold text-slate-900 mb-2"
                key={healthData.temperature.toFixed(1)}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {healthData.temperature.toFixed(1)}°C
              </motion.div>
              <div className="text-sm text-slate-500">
                Last update: {healthData.lastUpdate.toLocaleTimeString()}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Animated Data Flow Visualization */}
        <motion.div
          className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              🔄 Live Data Flow Visualization
            </h2>
            <p className="text-slate-600">
              Watch how your health data travels through security layers
            </p>
          </div>

          {/* Compact Horizontal Data Flow */}
          <div className="relative bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-8 overflow-hidden">
            {/* Animated Background Particles */}
            <div className="absolute inset-0">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-blue-300 rounded-full opacity-30"
                  animate={{
                    x: [50, 350, 650, 850],
                    y: [20 + i * 15, 30 + i * 15, 20 + i * 15, 30 + i * 15],
                    opacity: [0, 1, 1, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: i * 0.5,
                    ease: "linear"
                  }}
                />
              ))}
            </div>

            <div className="relative z-10">
              {/* Horizontal Flow Chain - Equal Sized Boxes */}
              <div className="flex items-center justify-center gap-4 px-4">
                
                {/* ESP32 Source */}
                <motion.div 
                  className="flex-shrink-0 text-center p-4 rounded-3xl bg-white/50 backdrop-blur-sm border-2 border-blue-200 w-32"
                  animate={{ 
                    scale: [1, 1.05, 1],
                    borderColor: ["rgba(59, 130, 246, 0.3)", "rgba(59, 130, 246, 0.8)", "rgba(59, 130, 246, 0.3)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-3 shadow-xl mx-auto"
                    animate={{ 
                      boxShadow: [
                        "0 0 0 0 rgba(59, 130, 246, 0.4)", 
                        "0 0 0 12px rgba(59, 130, 246, 0)", 
                        "0 0 0 0 rgba(59, 130, 246, 0.4)"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="text-2xl">📡</span>
                  </motion.div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">ESP32</h4>
                  <div className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full border border-red-200">
                    HR:{healthData.heartRate}
                  </div>
                </motion.div>

                {/* Flow Arrow 1 */}
                <motion.div
                  animate={{ x: [0, 12, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-blue-500 text-2xl font-bold"
                >
                  →
                </motion.div>

                {/* TLS Handshake */}
                <motion.div 
                  className="flex-shrink-0 text-center p-4 rounded-3xl bg-white/50 backdrop-blur-sm border-2 border-indigo-200 w-32"
                  animate={{ 
                    borderColor: ["rgba(99, 102, 241, 0.3)", "rgba(99, 102, 241, 0.8)", "rgba(99, 102, 241, 0.3)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-3 shadow-xl mx-auto"
                    animate={{ 
                      rotate: [0, 360],
                      boxShadow: [
                        "0 0 0 0 rgba(99, 102, 241, 0.4)", 
                        "0 0 0 12px rgba(99, 102, 241, 0)", 
                        "0 0 0 0 rgba(99, 102, 241, 0.4)"
                      ]
                    }}
                    transition={{ 
                      rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                      boxShadow: { duration: 2, repeat: Infinity }
                    }}
                  >
                    <span className="text-2xl">🤝</span>
                  </motion.div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">TLS</h4>
                  <div className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full border border-indigo-200">
                    Handshake
                  </div>
                </motion.div>

                {/* Flow Arrow 2 */}
                <motion.div
                  animate={{ x: [0, 12, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                  className="text-indigo-500 text-2xl font-bold"
                >
                  →
                </motion.div>

                {/* AES Encryption */}
                <motion.div 
                  className={`flex-shrink-0 text-center p-4 rounded-3xl bg-white/50 backdrop-blur-sm border-2 transition-all duration-500 w-32 ${
                    securityMode >= 2 ? 'border-yellow-300' : 'border-gray-300'
                  }`}
                  animate={securityMode >= 2 ? {
                    borderColor: ["rgba(251, 191, 36, 0.3)", "rgba(251, 191, 36, 0.9)", "rgba(251, 191, 36, 0.3)"],
                    scale: [1, 1.02, 1]
                  } : {
                    borderColor: ["rgba(156, 163, 175, 0.3)", "rgba(156, 163, 175, 0.6)", "rgba(156, 163, 175, 0.3)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <motion.div 
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 shadow-xl mx-auto ${
                      securityMode >= 2 ? 'bg-gradient-to-br from-yellow-500 to-orange-500' : 'bg-gray-400'
                    }`}
                    animate={securityMode >= 2 ? { 
                      scale: [1, 1.15, 1],
                      boxShadow: [
                        "0 0 0 0 rgba(251, 191, 36, 0.4)", 
                        "0 0 0 15px rgba(251, 191, 36, 0)", 
                        "0 0 0 0 rgba(251, 191, 36, 0.4)"
                      ]
                    } : {
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <span className="text-2xl">{securityMode >= 2 ? '🔒' : '🔓'}</span>
                  </motion.div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">AES-256</h4>
                  <div className={`text-xs px-2 py-1 rounded-full border ${
                    securityMode >= 2 ? 'bg-yellow-100 text-yellow-700 border-yellow-200' : 'bg-gray-100 text-gray-600 border-gray-200'
                  }`}>
                    {securityMode >= 2 ? 'Encrypted' : 'Disabled'}
                  </div>
                </motion.div>

                {/* Flow Arrow 3 */}
                <motion.div
                  animate={{ x: [0, 12, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                  className={`text-2xl font-bold ${securityMode >= 2 ? 'text-yellow-500' : 'text-gray-400'}`}
                >
                  →
                </motion.div>

                {/* HMAC Integrity */}
                <motion.div 
                  className={`flex-shrink-0 text-center p-4 rounded-3xl bg-white/50 backdrop-blur-sm border-2 transition-all duration-500 w-32 ${
                    securityMode === 3 ? 'border-green-300' : 'border-gray-300'
                  }`}
                  animate={securityMode === 3 ? {
                    borderColor: ["rgba(34, 197, 94, 0.3)", "rgba(34, 197, 94, 0.9)", "rgba(34, 197, 94, 0.3)"],
                    scale: [1, 1.02, 1]
                  } : {
                    borderColor: ["rgba(156, 163, 175, 0.3)", "rgba(156, 163, 175, 0.6)", "rgba(156, 163, 175, 0.3)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                >
                  <motion.div 
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 shadow-xl mx-auto ${
                      securityMode === 3 ? 'bg-gradient-to-br from-green-500 to-emerald-500' : 'bg-gray-400'
                    }`}
                    animate={securityMode === 3 ? { 
                      scale: [1, 1.15, 1],
                      boxShadow: [
                        "0 0 0 0 rgba(34, 197, 94, 0.4)", 
                        "0 0 0 15px rgba(34, 197, 94, 0)", 
                        "0 0 0 0 rgba(34, 197, 94, 0.4)"
                      ]
                    } : {
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                  >
                    <span className="text-2xl">{securityMode === 3 ? '🛡️' : '⚠️'}</span>
                  </motion.div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">HMAC</h4>
                  <div className={`text-xs px-2 py-1 rounded-full border ${
                    securityMode === 3 ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200'
                  }`}>
                    {securityMode === 3 ? 'Verified' : 'Disabled'}
                  </div>
                </motion.div>

                {/* Flow Arrow 4 */}
                <motion.div
                  animate={{ x: [0, 12, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.9 }}
                  className={`text-2xl font-bold ${securityMode === 3 ? 'text-green-500' : 'text-gray-400'}`}
                >
                  →
                </motion.div>

                {/* Cloud Database */}
                <motion.div 
                  className="flex-shrink-0 text-center p-4 rounded-3xl bg-white/50 backdrop-blur-sm border-2 border-purple-200 w-32"
                  animate={{ 
                    scale: [1, 1.05, 1],
                    borderColor: ["rgba(147, 51, 234, 0.3)", "rgba(147, 51, 234, 0.8)", "rgba(147, 51, 234, 0.3)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-3 shadow-xl mx-auto"
                    animate={{ 
                      boxShadow: [
                        "0 0 0 0 rgba(147, 51, 234, 0.4)", 
                        "0 0 0 12px rgba(147, 51, 234, 0)", 
                        "0 0 0 0 rgba(147, 51, 234, 0.4)"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                  >
                    <span className="text-2xl">☁️</span>
                  </motion.div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">Database</h4>
                  <div className={`text-xs px-2 py-1 rounded-full border ${
                    securityMode === 3 ? 'bg-green-100 text-green-700 border-green-200' :
                    securityMode === 2 ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
                    'bg-red-100 text-red-700 border-red-200'
                  }`}>
                    {getSecurityStatus().status}
                  </div>
                </motion.div>
              </div>

              {/* Data Transformation Display */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Raw Data */}
                <motion.div 
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border"
                  animate={{ 
                    borderColor: ["rgba(239, 68, 68, 0.3)", "rgba(239, 68, 68, 0.6)", "rgba(239, 68, 68, 0.3)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <h5 className="text-sm font-bold text-red-700 mb-2">📡 Raw Data</h5>
                  <div className="text-xs font-mono text-slate-600">
                    HR: {healthData.heartRate} BPM<br/>
                    SpO2: {healthData.spo2}%<br/>
                    Temp: {healthData.temperature.toFixed(1)}°C
                  </div>
                </motion.div>

                {/* AES Encrypted */}
                <motion.div 
                  className={`backdrop-blur-sm rounded-xl p-4 border transition-all duration-500 ${
                    securityMode >= 2 
                      ? 'bg-yellow-50/80 border-yellow-200' 
                      : 'bg-gray-50/80 border-gray-200 opacity-50'
                  }`}
                  animate={securityMode >= 2 ? {
                    borderColor: ["rgba(251, 191, 36, 0.3)", "rgba(251, 191, 36, 0.6)", "rgba(251, 191, 36, 0.3)"]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <h5 className={`text-sm font-bold mb-2 ${
                    securityMode >= 2 ? 'text-yellow-700' : 'text-gray-600'
                  }`}>
                    🔒 AES Encrypted
                  </h5>
                  <div className="text-xs font-mono text-slate-600">
                    {securityMode >= 2 ? (
                      <>a8f5f167f44f...<br/>256-bit CBC<br/>Encrypted ✓</>
                    ) : (
                      <>No Encryption<br/>Vulnerable<br/>Plain Text ⚠️</>
                    )}
                  </div>
                </motion.div>

                {/* HMAC Protected */}
                <motion.div 
                  className={`backdrop-blur-sm rounded-xl p-4 border transition-all duration-500 ${
                    securityMode === 3 
                      ? 'bg-green-50/80 border-green-200' 
                      : 'bg-gray-50/80 border-gray-200 opacity-50'
                  }`}
                  animate={securityMode === 3 ? {
                    borderColor: ["rgba(34, 197, 94, 0.3)", "rgba(34, 197, 94, 0.6)", "rgba(34, 197, 94, 0.3)"]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                >
                  <h5 className={`text-sm font-bold mb-2 ${
                    securityMode === 3 ? 'text-green-700' : 'text-gray-600'
                  }`}>
                    🛡️ HMAC Protected
                  </h5>
                  <div className="text-xs font-mono text-slate-600">
                    {securityMode === 3 ? (
                      <>b4a7c3e9f2d8...<br/>SHA-256 Hash<br/>Tamper-Proof ✓</>
                    ) : (
                      <>No Verification<br/>Can be Modified<br/>Vulnerable ⚠️</>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Security Status Bar */}
          <div className="mt-8 p-4 rounded-xl border-2 border-dashed border-slate-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{getSecurityStatus().emoji}</span>
                <div>
                  <h4 className="font-bold text-slate-900">Current Security Level</h4>
                  <p className="text-sm text-slate-600">{getSecurityStatus().name} - {getSecurityStatus().status}</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                  securityMode === 1 ? 'bg-red-100 text-red-800' :
                  securityMode === 2 ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  Security Level: {securityMode}/3
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions - Full Width */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Link to="/security">
            <motion.div
              className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-xl border border-purple-200 p-8 hover:shadow-2xl transition-all cursor-pointer group"
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-center">
                <div className="p-4 bg-purple-500 rounded-2xl mx-auto w-fit mb-4 group-hover:bg-purple-600 transition-colors">
                  <ShieldCheckIcon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Security Center</h3>
                <p className="text-sm text-slate-600 mb-4">Configure encryption modes and security settings</p>
                <div className="text-xs text-purple-600 font-medium">
                  Current: {getSecurityStatus().name}
                </div>
              </div>
            </motion.div>
          </Link>

          <Link to="/esp32">
            <motion.div
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-xl border border-blue-200 p-8 hover:shadow-2xl transition-all cursor-pointer group"
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-center">
                <div className="p-4 bg-blue-500 rounded-2xl mx-auto w-fit mb-4 group-hover:bg-blue-600 transition-colors">
                  <BoltIcon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">ESP32 Monitor</h3>
                <p className="text-sm text-slate-600 mb-4">Real-time sensor data and detailed analytics</p>
                <div className="text-xs text-blue-600 font-medium">
                  Status: Connected
                </div>
              </div>
            </motion.div>
          </Link>

          <Link to="/analytics">
            <motion.div
              className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-xl border border-green-200 p-8 hover:shadow-2xl transition-all cursor-pointer group"
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-center">
                <div className="p-4 bg-green-500 rounded-2xl mx-auto w-fit mb-4 group-hover:bg-green-600 transition-colors">
                  <span className="text-2xl text-white">📊</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Analytics</h3>
                <p className="text-sm text-slate-600 mb-4">Health trends and data visualization</p>
                <div className="text-xs text-green-600 font-medium">
                  Charts & Reports
                </div>
              </div>
            </motion.div>
          </Link>

          <Link to="/devices">
            <motion.div
              className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl shadow-xl border border-orange-200 p-8 hover:shadow-2xl transition-all cursor-pointer group"
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-center">
                <div className="p-4 bg-orange-500 rounded-2xl mx-auto w-fit mb-4 group-hover:bg-orange-600 transition-colors">
                  <span className="text-2xl text-white">📱</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Device Manager</h3>
                <p className="text-sm text-slate-600 mb-4">Manage connected IoT devices</p>
                <div className="text-xs text-orange-600 font-medium">
                  1 Device Active
                </div>
              </div>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
